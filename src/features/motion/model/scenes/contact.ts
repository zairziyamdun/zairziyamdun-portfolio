import { dur, ease, SCRUB, scatter } from '../tokens'
import type { Scene } from '../types'

/**
 * Финал: стек собирается из разлетевшихся плашек, красная поверхность
 * раскрывается вместе со скроллом от правого края, призыв режется строками,
 * круг «выстреливает» с поворотом.
 */
export const contactScene: Scene = (root, { gsap, desktop }) => {
	const q = gsap.utils.selector(root)
	const cta = q('[data-a="cta"]')[0]

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 82%' }
		})
		.from(q('[data-a="stack-label"]'), {
			opacity: 0,
			x: -24,
			ease: ease.flow
		})
		.from(
			q('[data-a="chip"]'),
			{
				opacity: 0,
				x: i => scatter(i, 120),
				y: i => scatter(i + 11, 80),
				rotation: i => scatter(i + 4, 30),
				scale: 0.6,
				stagger: { each: 0.035, from: 'random' },
				ease: ease.snap,
				duration: dur.editorial
			},
			0.1
		)
		.from(
			q('[data-a="footer"] > *'),
			{ opacity: 0, y: 16, stagger: 0.06, ease: ease.flow },
			0.5
		)

	// Поверхность раскрывается на скролле: зритель сам «открывает» финал.
	gsap.fromTo(
		q('[data-a="surface"]'),
		{ clipPath: desktop ? 'inset(0% 0% 0% 70%)' : 'inset(0% 0% 0% 100%)' },
		{
			clipPath: 'inset(0% 0% 0% 0%)',
			ease: desktop ? 'none' : ease.expressive,
			duration: dur.editorial,
			scrollTrigger: desktop
				? { trigger: cta, start: 'top 95%', end: 'top 72%', scrub: SCRUB }
				: { trigger: cta, start: 'top 85%' }
		}
	)

	// Светлый текст живёт только на красном: призыв стартует, когда поверхность раскрыта.
	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: cta, start: 'top 72%' }
		})
		.from(q('[data-a="title"] .r-line > *'), {
			yPercent: 110,
			skewY: 6,
			stagger: 0.1,
			duration: dur.editorial
		})
		.from(
			q('[data-a="circle"]'),
			{ scale: 0, rotation: -120, ease: ease.snap, duration: 1 },
			0.25
		)
}
