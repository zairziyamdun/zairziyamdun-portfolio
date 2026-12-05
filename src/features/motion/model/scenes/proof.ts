import { dur, ease, SCRUB, scatter } from '../tokens'
import type { Scene } from '../types'

/** Факты: линии расходятся встречно, числа собираются из разлетевшихся знаков, кадр въезжает справа. */
export const proofScene: Scene = (root, { gsap, SplitText, depth }) => {
	const q = gsap.utils.selector(root)
	const numbers = SplitText.create(q('[data-a="number"]'), { type: 'chars' })

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 88%' }
		})
		.from(q('[data-a="rule-top"]'), {
			scaleX: 0,
			transformOrigin: '0% 50%',
			ease: ease.precision
		})
		.from(
			q('[data-a="rule-bottom"]'),
			{ scaleX: 0, transformOrigin: '100% 50%', ease: ease.precision },
			0
		)
		.from(
			q('[data-a="divider"]'),
			{
				scaleY: 0,
				transformOrigin: '50% 0%',
				stagger: 0.1,
				ease: ease.precision
			},
			0.2
		)
		.from(
			numbers.chars,
			{
				opacity: 0,
				x: i => scatter(i, 40),
				y: i => scatter(i + 7, 70),
				rotation: i => scatter(i + 3, 25),
				stagger: { each: 0.05, from: 'random' },
				duration: dur.editorial
			},
			0.15
		)
		.from(
			q('[data-a="caption"]'),
			{ opacity: 0, x: -28, stagger: 0.08, ease: ease.flow },
			0.45
		)
		.from(
			q('[data-a="frame"]'),
			{
				clipPath: 'inset(0% 0% 0% 100%)',
				ease: ease.expressive,
				duration: dur.editorial
			},
			0.1
		)
		.from(
			q('[data-a="frame-media"]'),
			{ scale: 1.35, xPercent: 12, ease: ease.cut, duration: dur.expressive },
			0.1
		)

	if (!depth) return
	// Скраб — на вложенном слое, чтобы не спорить с раскрытием кадра.
	gsap.fromTo(
		q('[data-a="frame-media"] > *'),
		{ xPercent: 4, scale: 1.12 },
		{
			xPercent: -4,
			scale: 1.12,
			ease: 'none',
			immediateRender: false,
			scrollTrigger: {
				trigger: root,
				start: 'top 60%',
				end: 'bottom top',
				scrub: SCRUB
			}
		}
	)
}
