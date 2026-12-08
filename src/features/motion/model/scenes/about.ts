import { pick } from '../primitives'
import { EASE, SCRUB } from '../tokens'
import type { Scene } from '../types'

/** Зазор между модулями, когда форма распадается, в единицах viewBox. */
const GAP = 3

type Box = { x: number; y: number; width: number; height: number }

function readBox(rect: SVGRectElement): Box {
	return {
		x: rect.x.baseVal.value,
		y: rect.y.baseVal.value,
		width: rect.width.baseVal.value,
		height: rect.height.baseVal.value
	}
}

function parseBox(value: string | undefined): Box | null {
	const [x, y, width, height] = (value ?? '').split(' ').map(Number)
	if ([x, y, width, height].some(n => n === undefined || Number.isNaN(n)))
		return null
	return { x, y, width, height } as Box
}

const inset = (box: Box, gap: number): Box => ({
	x: box.x + gap,
	y: box.y + gap,
	width: box.width - gap * 2,
	height: box.height - gap * 2
})

/**
 * Обо мне — Engineering Morph, авторская сцена: «просто снаружи — инженерия
 * внутри». Со скроллом окно фасада (1) стоит цельной формой, (2) делится на
 * модули, (3) модули идут строго по линиям сетки — сначала по горизонтали,
 * потом по вертикали, (4) встают в ячейки лестницей вдоль диагонали фасада,
 * и их связывает разводка, (5) тем же путём возвращаются в окно.
 * Текст рядом не двигается.
 */
export const aboutScene: Scene = (root, { gsap, desktop }) => {
	const [stage] = pick(root, 'morph-stage')
	const [whole] = pick(root, 'morph-whole')
	const [wire] = pick(root, 'morph-wire')
	const modules = pick(root, 'morph-module').filter(
		(node): node is HTMLElement & SVGRectElement =>
			node instanceof SVGRectElement
	)
	if (!stage || !whole || !modules.length) return

	const tl = gsap.timeline({
		defaults: { ease: 'power2.inOut', duration: 1 },
		// На широком экране кадр закреплён, и сцена идёт всю секцию; на узком — пока кадр в экране.
		scrollTrigger: desktop
			? {
					trigger: root,
					start: 'top 55%',
					end: 'bottom 75%',
					scrub: SCRUB
				}
			: { trigger: stage, start: 'top 80%', end: 'bottom 10%', scrub: SCRUB }
	})

	// 1 → 2: простая форма уступает место модулям, между ними открываются швы.
	tl.set(whole, { opacity: 0 }, 0.6).set(modules, { opacity: 1 }, 0.6)

	modules.forEach((module, index) => {
		const from = readBox(module)
		const to = parseBox(module.dataset.to)
		if (!to) return
		const split = inset(from, GAP)
		const lag = index * 0.08

		tl.to(module, { attr: split, duration: 0.5 }, 0.6)
			// 3: сначала по горизонтали — вдоль перекрытия.
			.to(
				module,
				{ attr: { x: to.x, width: to.width }, duration: 1.2 },
				1.3 + lag
			)
			// 4: затем по вертикали — вдоль пилона, в свою ячейку.
			.to(
				module,
				{ attr: { y: to.y, height: to.height }, duration: 1.2 },
				2.6 + lag
			)
			// 5: обратно тем же путём, в обратном порядке осей.
			.to(
				module,
				{ attr: { y: split.y, height: split.height }, duration: 1.2 },
				6.2 + lag
			)
			.to(
				module,
				{ attr: { x: split.x, width: split.width }, duration: 1.2 },
				7.5 + lag
			)
			.to(module, { attr: from, duration: 0.5 }, 9)
	})

	if (wire)
		tl.to(wire, { strokeDashoffset: 0, duration: 0.8, ease: EASE.scroll }, 4.2)
			// Структура держится, пока читается середина секции.
			.to(wire, { strokeDashoffset: 1, duration: 0.4, ease: EASE.scroll }, 5.8)

	tl.set(modules, { opacity: 0 }, 9.6).set(whole, { opacity: 1 }, 9.6)
	// Хвост: форма снова цельная до конца секции.
	tl.to({}, { duration: 0.4 }, 9.6)
}
