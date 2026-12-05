import { dur, ease, SCRUB, scatter } from '../tokens'
import type { Scene } from '../types'

/**
 * Девиз в двух почерках: «строгая» половина режется из-под маски ровно,
 * «гибкая» — собирается из разлетевшихся слов с упругим наклоном. Кадр
 * открывается шторкой снизу, шаги метода въезжают справа встречно девизу.
 */
export const aboutScene: Scene = (
	root,
	{ gsap, SplitText, desktop, depth }
) => {
	const q = gsap.utils.selector(root)
	const soft = SplitText.create(q('[data-a="title"] .r-soft > *'), {
		type: 'words'
	})

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 78%' }
		})
		.from(q('[data-a="photo"]'), {
			clipPath: 'inset(100% 0% 0% 0%)',
			ease: ease.expressive,
			duration: dur.editorial
		})
		.from(
			q('[data-a="photo-media"]'),
			{ scale: 1.5, rotation: -4, duration: dur.expressive },
			0
		)
		.from(
			q('[data-a="rule"]'),
			{
				scaleX: 0,
				transformOrigin: (i: number) => (i ? '100% 50%' : '0% 50%'),
				ease: ease.precision
			},
			0.2
		)
		.from(q('[data-a="label"]'), { opacity: 0, x: -24, ease: ease.flow }, 0.3)
		.from(
			q('[data-a="title"] .r-line > *'),
			{ yPercent: 110, stagger: 0.09, ease: ease.precision, duration: 0.8 },
			0.35
		)
		.from(
			soft.words,
			{
				opacity: 0,
				x: i => scatter(i, 90),
				y: i => 30 + Math.abs(scatter(i + 5, 50)),
				rotation: i => scatter(i + 2, 14),
				scale: 0.7,
				filter: 'blur(8px)',
				stagger: 0.07,
				ease: ease.elastic,
				duration: dur.expressive
			},
			0.7
		)
		.from(
			q('[data-a="flex"]'),
			{ skewX: -18, ease: ease.elastic, duration: dur.expressive },
			0.85
		)
		.from(
			q('[data-a="divider"]'),
			{
				scaleY: 0,
				transformOrigin: '50% 0%',
				ease: ease.precision,
				duration: dur.editorial
			},
			0.45
		)
		.from(
			q('[data-a="step"]'),
			{
				x: desktop ? 120 : 40,
				opacity: 0,
				stagger: 0.1,
				duration: dur.editorial
			},
			0.5
		)
		.from(
			q('[data-a="step-rule"]'),
			{
				scaleX: 0,
				transformOrigin: '100% 50%',
				stagger: 0.1,
				ease: ease.precision
			},
			0.6
		)
		.from(q('[data-a="step-name"]'), { yPercent: 110, stagger: 0.1 }, 0.65)

	if (!desktop || !depth) return
	// Строгая и гибкая колонки расходятся встречно — композиция «дышит» на скролле.
	const scrub = {
		trigger: root,
		start: 'top bottom',
		end: 'bottom top',
		scrub: SCRUB
	}
	gsap.fromTo(
		q('[data-a="motto"]'),
		{ y: 40 },
		{ y: -40, ease: 'none', immediateRender: false, scrollTrigger: scrub }
	)
	gsap.fromTo(
		q('[data-a="steps"]'),
		{ y: -30 },
		{ y: 30, ease: 'none', immediateRender: false, scrollTrigger: scrub }
	)
	gsap.fromTo(
		q('[data-a="photo-media"] > *'),
		{ yPercent: -6 },
		{ yPercent: 6, ease: 'none', immediateRender: false, scrollTrigger: scrub }
	)
}
