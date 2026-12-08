import { offLeft, offRight, scaleTravel } from './geometry'
import { DUR, EASE, ENTER, SCRUB, STAGGER } from './tokens'
import type { MotionEnv } from './types'

/** Элементы с `data-m="name"` внутри корня — разметка помечает, сцена двигает. */
export function pick(root: Element, name: string) {
	return [...root.querySelectorAll<HTMLElement>(`[data-m="${name}"]`)]
}

/** Внутренние строки масок `.r-line` / `.r-soft` внутри элемента. */
export function lines(root: Element) {
	return [
		...root.querySelectorAll<HTMLElement>('.r-line > span, .r-soft > span')
	]
}

/** Граница появления уже пройдена: элемент в кадре при старте сцен. */
function alreadySeen(element: Element, line = ENTER) {
	return element.getBoundingClientRect().top < window.innerHeight * line
}

/**
 * Разовое появление: проигрывается, когда триггер входит в экран, и не
 * повторяется при обратной прокрутке. Если секция уже на экране (переход по
 * якорю, включение движения посреди страницы), она сразу в финальном
 * состоянии — без вспышки «спрятал и показал».
 */
export function onEnter(
	{ gsap, ScrollTrigger }: MotionEnv,
	trigger: Element,
	build: (tl: gsap.core.Timeline) => void,
	line = ENTER
) {
	const tl = gsap.timeline({ paused: true })
	build(tl)
	if (alreadySeen(trigger, line)) {
		tl.progress(1)
		return tl
	}
	ScrollTrigger.create({
		trigger,
		start: `clamp(top ${line * 100}%)`,
		once: true,
		onEnter: () => tl.play()
	})
	return tl
}

/** Маска крупной типографики: строки поднимаются из-под своей границы. */
export function maskIn(tl: gsap.core.Timeline, targets: Element[], at = 0) {
	if (!targets.length) return tl
	return tl.from(
		targets,
		{
			yPercent: 108,
			duration: DUR.type,
			ease: EASE.strong,
			stagger: STAGGER.lines
		},
		at
	)
}

/**
 * Сдвиг, уводящий элемент за край экрана, — функция для GSAP: при resize
 * ScrollTrigger пересчитывает её от реальной геометрии.
 */
export function beyond(
	gsap: MotionEnv['gsap'],
	element: Element,
	side: 'left' | 'right',
	share = 1
) {
	return () => {
		const current = Number(gsap.getProperty(element, 'x')) || 0
		const box = element.getBoundingClientRect()
		const distance =
			side === 'right'
				? offRight(box, current, window.innerWidth)
				: offLeft(box, current)
		return scaleTravel(distance, share)
	}
}

/** Общие параметры скраба: пересчёт траекторий при resize. */
export function scrub(
	trigger: Element,
	start: string,
	end: string
): ScrollTrigger.Vars {
	return { trigger, start, end, scrub: SCRUB, invalidateOnRefresh: true }
}

/**
 * Разовое появление модулей серией: попавшие в экран вместе выходят с
 * минимальным stagger, остальные — по мере прокрутки. Уже видимые при старте
 * стоят на месте.
 */
export function enterBatch(
	{ gsap, ScrollTrigger }: MotionEnv,
	elements: HTMLElement[],
	from: gsap.TweenVars,
	to: gsap.TweenVars
) {
	const pending = elements.filter(element => !alreadySeen(element))
	if (!pending.length) return
	gsap.set(pending, from)
	ScrollTrigger.batch(pending, {
		start: `clamp(top ${ENTER * 100}%)`,
		once: true,
		onEnter: batch =>
			gsap.to(batch, {
				...to,
				duration: DUR.small,
				ease: EASE.out,
				stagger: STAGGER.base,
				overwrite: true
			})
	})
}
