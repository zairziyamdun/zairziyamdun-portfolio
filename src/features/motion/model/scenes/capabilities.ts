import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Умения: заголовок въезжает справа на скролле и переворачивает буквы,
 * строки собираются встречно — польза слева, технологии справа.
 */
export const capabilitiesScene: Scene = (
	root,
	{ gsap, SplitText, desktop }
) => {
	const q = gsap.utils.selector(root)
	const title = SplitText.create(q('[data-a="title"] .r-line > *'), {
		type: 'chars'
	})

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 75%' }
		})
		.from(q('[data-a="label"]'), { opacity: 0, x: -24, ease: ease.flow })
		.from(
			title.chars,
			{
				yPercent: 100,
				rotationX: -90,
				transformOrigin: '50% 100%',
				stagger: 0.025,
				ease: ease.expressive,
				duration: dur.editorial
			},
			0.05
		)
		.from(q('[data-a="lead"]'), { opacity: 0, x: 40, ease: ease.flow }, 0.4)

	for (const row of q('[data-a="row"]')) {
		const r = gsap.utils.selector(row)
		gsap
			.timeline({
				defaults: { ease: ease.cut, duration: dur.reveal },
				scrollTrigger: { trigger: row, start: 'top 88%' }
			})
			.from(r('[data-a="row-rule"]'), {
				scaleX: 0,
				transformOrigin: '0% 50%',
				ease: ease.precision,
				duration: 0.8
			})
			.from(r('[data-a="row-name"]'), { xPercent: -30, opacity: 0 }, 0.1)
			.from(
				r('[data-a="row-value"]'),
				{ y: 24, opacity: 0, ease: ease.flow },
				0.2
			)
			.from(r('[data-a="row-meta"]'), { x: desktop ? 80 : 24, opacity: 0 }, 0.2)
	}

	if (!desktop) return
	// Заголовок «приезжает» вместе со скроллом — секция входит справа целиком.
	gsap.fromTo(
		q('[data-a="title"]'),
		{ xPercent: 18 },
		{
			xPercent: 0,
			ease: 'none',
			immediateRender: false,
			scrollTrigger: {
				trigger: root,
				start: 'top bottom',
				end: 'top 30%',
				scrub: SCRUB
			}
		}
	)
}
