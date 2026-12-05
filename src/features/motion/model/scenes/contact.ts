import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Финал — громко: красная плоскость раскрывается вместе со скроллом от
 * правого края; только когда она раскрыта, призыв режется строками, а
 * каналы связи проводятся линиями и проступают по очереди — светлый текст
 * никогда не оказывается на бежевом.
 */
export const contactScene: Scene = (root, { gsap, desktop }) => {
	const q = gsap.utils.selector(root)
	const cta = q('[data-a="cta"]')[0]

	gsap.fromTo(
		q('[data-a="surface"]'),
		{ clipPath: desktop ? 'inset(0% 0% 0% 60%)' : 'inset(0% 0% 0% 100%)' },
		{
			clipPath: 'inset(0% 0% 0% 0%)',
			ease: desktop ? 'none' : ease.expressive,
			duration: dur.editorial,
			scrollTrigger: desktop
				? { trigger: cta, start: 'top 95%', end: 'top 60%', scrub: SCRUB }
				: { trigger: cta, start: 'top 85%' }
		}
	)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: cta, start: 'top 60%' }
		})
		.from(q('[data-a="label"]'), { opacity: 0, x: -20, ease: ease.flow })
		.from(
			q('[data-a="title"] .r-line > *'),
			{ yPercent: 110, stagger: 0.1, duration: dur.editorial },
			0.05
		)
		.from(q('[data-a="lead"]'), { opacity: 0, y: 16, ease: ease.flow }, 0.35)
		.from(
			q('[data-a="channel-rule"]'),
			{
				scaleX: 0,
				transformOrigin: '0% 50%',
				stagger: 0.1,
				ease: ease.precision
			},
			0.45
		)
		.from(
			q('[data-a="channel"] > :not([data-a]), [data-a="location"]'),
			{ opacity: 0, y: 12, stagger: 0.06, ease: ease.flow },
			0.55
		)
}
