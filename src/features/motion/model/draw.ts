import type { gsap as Gsap } from 'gsap'
import { dur, ease } from './tokens'

type Timeline = ReturnType<typeof Gsap.timeline>

/**
 * Схема чертится: линии (`data-a="draw"`, pathLength = 1) прочерчиваются
 * по очереди, затем заливки поднимаются снизу. clearProps возвращает
 * линиям их собственный пунктир из атрибута.
 */
export function drawSchematic(
	tl: Timeline,
	root: Element,
	position: number,
	length: number = dur.expressive
) {
	const lines = root.querySelectorAll('[data-a="draw"]')
	const fills = root.querySelectorAll('[data-a="fill"]')
	if (lines.length === 0) return tl
	// Пунктирные линии рисуются как сплошные и в конце возвращают свой пунктир.
	tl.fromTo(
		lines,
		{ strokeDasharray: '1 1', strokeDashoffset: 1 },
		{
			strokeDashoffset: 0,
			ease: ease.precision,
			duration: length * 0.7,
			stagger: { amount: length * 0.6 },
			clearProps: 'strokeDasharray,strokeDashoffset'
		},
		position
	)
	if (fills.length > 0)
		tl.from(
			fills,
			{
				scaleY: 0,
				transformOrigin: '50% 100%',
				ease: ease.expressive,
				duration: dur.reveal,
				stagger: 0.12
			},
			position + length * 0.75
		)
	return tl
}
