import { bendLine, rollOpacity, rollPoint, stripBounds } from '../paper-roll'
import { pick } from '../primitives'
import type { Scene } from '../types'

/** Линия изгиба — доля высоты экрана: ниже неё лист намотан на валик. */
const BEND = 0.8
/** Высота полосы, px: меньше — глаже дуга, но больше слоёв на кадр. */
const STRIP = 40
const MAX_STRIPS = 14
const PERSPECTIVE = 1200

type Strip = { element: HTMLElement; top: number; height: number }

type Rig = {
	card: HTMLElement
	/** Исходное содержимое карточки: прячется, пока видна согнутая копия. */
	originals: HTMLElement[]
	layer: HTMLElement
	strips: Strip[]
	width: number
	height: number
	bent: boolean
}

/**
 * Копия карточки для полосы: без id и меток сцен. Картинкам отдаётся уже
 * загруженный адрес — копия не качает и не декодирует кадр заново.
 */
function face(card: HTMLElement, originals: HTMLElement[], width: number) {
	const copy = document.createElement('div')
	copy.className = card.className
	for (const child of originals) copy.append(child.cloneNode(true))
	for (const node of copy.querySelectorAll('[id], [data-m]')) {
		node.removeAttribute('id')
		node.removeAttribute('data-m')
	}
	const loaded = [...card.querySelectorAll('img')]
	copy.querySelectorAll('img').forEach((image, index) => {
		const original = loaded[index]
		// Ещё не загруженный кадр копия возьмёт по тому же srcset — из того же кеша.
		if (!original?.complete || !original.currentSrc) return
		image.removeAttribute('srcset')
		image.removeAttribute('sizes')
		image.loading = 'eager'
		image.src = original.currentSrc
	})
	Object.assign(copy.style, {
		position: 'absolute',
		left: '0',
		width: `${width}px`,
		margin: '0',
		outline: 'none'
	})
	return copy
}

/**
 * Слой поверх карточки. Каждая полоса — свой небольшой слой высотой с
 * полосу (обрезка через overflow, а не clip-path): браузер растрирует и
 * двигает только видимый кусок, а не копию карточки целиком.
 */
function build(card: HTMLElement): Rig {
	const originals = [...card.children] as HTMLElement[]
	const width = card.offsetWidth
	const height = card.offsetHeight
	const layer = document.createElement('div')
	layer.setAttribute('aria-hidden', 'true')
	layer.inert = true
	Object.assign(layer.style, {
		position: 'absolute',
		inset: '0',
		pointerEvents: 'none',
		perspective: `${PERSPECTIVE}px`,
		display: 'none'
	})
	const strips = stripBounds(height, STRIP, MAX_STRIPS).map(bounds => {
		const element = document.createElement('div')
		// Полоса на 1 px выше: на дуге соседние полосы не расходятся щелью.
		Object.assign(element.style, {
			position: 'absolute',
			left: '0',
			right: '0',
			top: `${bounds.top}px`,
			height: `${bounds.height + 1}px`,
			overflow: 'hidden',
			transformOrigin: '50% 0',
			backfaceVisibility: 'hidden'
		})
		const copy = face(card, originals, width)
		copy.style.top = `${-bounds.top}px`
		element.append(copy)
		layer.append(element)
		return { element, ...bounds }
	})
	card.append(layer)
	return { card, originals, layer, strips, width, height, bent: false }
}

/** Согнутая копия и настоящая карточка меняются местами без вспышки. */
function setBent(rig: Rig, bent: boolean) {
	if (rig.bent === bent) return
	rig.bent = bent
	rig.layer.style.display = bent ? 'block' : 'none'
	for (const node of rig.originals) node.style.opacity = bent ? '0' : ''
}

function destroy(rig: Rig) {
	setBent(rig, false)
	rig.layer.remove()
}

/**
 * Все проекты — Paper Roll: у нижнего края экрана лежит невидимый валик,
 * карточка выходит из-под него согнутым листом и распрямляется, пока
 * поднимается к линии изгиба. Дуга собрана из полос-копий карточки,
 * собранных один раз при старте: при прокрутке меняются только transform
 * и opacity. Настоящая карточка в это время прозрачна, но кликабельна.
 */
export const catalogScene: Scene = (root, { ScrollTrigger, desktop }) => {
	const cards = pick(root, 'catalog-card')
	if (!cards.length) return

	const radius = desktop ? 220 : 140
	let rigs = cards.map(build)
	let frame = 0

	const paint = () => {
		frame = 0
		const viewport = window.innerHeight
		const maxScroll = document.documentElement.scrollHeight - viewport
		const scrollY = window.scrollY
		// Сначала все замеры, потом все записи — без принудительных пересчётов вёрстки.
		const boxes = rigs.map(rig => rig.card.getBoundingClientRect())
		rigs.forEach((rig, index) => {
			const box = boxes[index]
			const line = bendLine({
				viewport,
				share: BEND,
				bottom: box.bottom,
				scrollY,
				maxScroll
			})
			const bent = box.bottom > line && box.top < viewport
			setBent(rig, bent)
			if (!bent) return
			rig.layer.style.perspectiveOrigin = `50% ${viewport / 2 - box.top}px`
			for (const strip of rig.strips) {
				const top = box.top + strip.top
				const middle = top + strip.height / 2
				const point = rollPoint(top - line, radius)
				const angle = rollPoint(middle - line, radius).angle
				const shift = top > line ? line + point.y - top : 0
				// Плоской полосе 3D-слой не нужен: браузер не держит лишних слоёв.
				strip.element.style.transform =
					angle === 0 && shift === 0
						? ''
						: `translate3d(0, ${shift}px, ${point.z}px) rotateX(${-angle}rad)`
				strip.element.style.opacity = String(rollOpacity(angle))
			}
		})
	}

	// Не больше одной отрисовки за кадр, сколько бы событий прокрутки ни пришло.
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(paint)
	}

	// Полосы режутся заново, только если карточка правда сменила размер.
	const rebuild = () => {
		const changed = rigs.some(
			rig =>
				rig.card.offsetWidth !== rig.width ||
				rig.card.offsetHeight !== rig.height
		)
		if (changed) {
			for (const rig of rigs) destroy(rig)
			rigs = cards.map(build)
		}
		paint()
	}

	paint()
	const trigger = ScrollTrigger.create({
		trigger: root,
		start: 'top bottom',
		end: 'bottom top',
		onUpdate: schedule
	})
	ScrollTrigger.addEventListener('refresh', rebuild)

	return () => {
		cancelAnimationFrame(frame)
		ScrollTrigger.removeEventListener('refresh', rebuild)
		trigger.kill()
		for (const rig of rigs) destroy(rig)
	}
}
