import { dur, ease } from '../tokens'
import type { Scene } from '../types'

/**
 * Возможности — сухой ритм: красная плоскость раскрывается слева, заголовок
 * режется строками, стрелка «щёлкает» вниз к списку. Каждая строка входит,
 * когда до неё доходит чтение: линия прочерчивается, номер и название
 * выходят из-под маски, польза и технологии проступают справа.
 */
export const capabilitiesScene: Scene = (root, { gsap, desktop }) => {
	const q = gsap.utils.selector(root)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 75%' }
		})
		.from(q('[data-a="surface"]'), {
			clipPath: 'inset(0% 100% 0% 0%)',
			ease: ease.expressive,
			duration: dur.editorial
		})
		.from(q('[data-a="label"]'), { opacity: 0, x: -20, ease: ease.flow }, 0.4)
		.from(
			q('[data-a="title"] .r-line > *'),
			{ yPercent: 110, stagger: 0.1, duration: dur.editorial },
			0.45
		)
		.from(q('[data-a="lead"]'), { opacity: 0, y: 16, ease: ease.flow }, 0.75)
		.from(
			q('[data-a="arrow"]'),
			{ x: -24, y: -24, opacity: 0, ease: ease.snap },
			0.85
		)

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
			.from(r('[data-a="row-index"]'), { opacity: 0 }, 0.15)
			.from(
				r('[data-a="row-name"]'),
				{ clipPath: 'inset(0% 0% 100% 0%)', y: 16 },
				0.15
			)
			.from(
				r('[data-a="row-value"]'),
				{ x: desktop ? 48 : 0, y: desktop ? 0 : 16, opacity: 0 },
				0.3
			)
	}
}
