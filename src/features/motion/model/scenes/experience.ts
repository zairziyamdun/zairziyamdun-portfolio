import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Опыт — самая спокойная сцена: заголовок печатается по буквам из-под
 * маски, линия хронологии растёт со скроллом, запись в зоне чтения
 * получает полный цвет. Текст записей не прячется.
 */
export const experienceScene: Scene = (
	root,
	{ gsap, ScrollTrigger, SplitText }
) => {
	const q = gsap.utils.selector(root)
	const title = SplitText.create(q('[data-a="title"]'), {
		type: 'chars',
		mask: 'chars'
	})

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 75%' }
		})
		.from(q('[data-a="label"]'), { opacity: 0, x: -24, ease: ease.flow })
		.from(title.chars, { yPercent: 110, stagger: 0.03 }, 0.05)
		.from(
			q('[data-a="rule"]'),
			{
				scaleX: 0,
				transformOrigin: '0% 50%',
				ease: ease.precision,
				duration: dur.editorial
			},
			0.2
		)

	gsap.from(q('[data-a="progress"]'), {
		scaleY: 0,
		ease: 'none',
		scrollTrigger: {
			trigger: q('[data-a="timeline"]')[0],
			start: 'top 55%',
			end: 'bottom 55%',
			scrub: SCRUB
		}
	})

	const rows = q('[data-a="row"]')
	for (const row of rows) {
		ScrollTrigger.create({
			trigger: row,
			start: 'top 60%',
			end: 'bottom 40%',
			onToggle: self => row.toggleAttribute('data-active', self.isActive)
		})
	}
	return () => {
		for (const row of rows) row.removeAttribute('data-active')
	}
}
