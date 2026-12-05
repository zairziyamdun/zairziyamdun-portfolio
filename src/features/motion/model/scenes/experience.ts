import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Опыт — самая спокойная сцена: тёмная полоса раскрывается от центра к
 * краям, заголовок режется строками, линия хронологии растёт со скроллом,
 * а запись в зоне чтения получает полный цвет. Текст записей не прячется.
 * Стек собирается спецификацией: вертикали прочерчиваются сверху, позиции
 * выходят из-под маски столбцами.
 */
export const experienceScene: Scene = (root, { gsap, ScrollTrigger }) => {
	const q = gsap.utils.selector(root)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 80%' }
		})
		.from(q('[data-a="band"]'), {
			clipPath: 'inset(0% 50% 0% 50%)',
			ease: ease.expressive,
			duration: dur.editorial
		})
		.from(q('[data-a="label"]'), { opacity: 0, x: -20, ease: ease.flow }, 0.4)
		.from(
			q('[data-a="title"] .r-line > *'),
			{ yPercent: 110, stagger: 0.1, duration: dur.editorial },
			0.45
		)
		.from(q('[data-a="lead"]'), { opacity: 0, y: 16, ease: ease.flow }, 0.7)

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

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: {
				trigger: q('[data-a="stack-title"]')[0],
				start: 'top 85%'
			}
		})
		.from(q('[data-a="stack-title"]'), {
			clipPath: 'inset(100% 0% 0% 0%)',
			y: 24
		})
		.from(
			q('[data-a="stack-rule"]'),
			{
				scaleY: 0,
				transformOrigin: '50% 0%',
				stagger: 0.1,
				ease: ease.precision,
				duration: dur.editorial
			},
			0.15
		)
		.from(q('[data-a="stack-item"]'), { yPercent: 110, stagger: 0.03 }, 0.25)

	return () => {
		for (const row of rows) row.removeAttribute('data-active')
	}
}
