import { beyond, maskIn, pick } from '../primitives'
import { DUR, EASE, NUDGE, STAGGER } from '../tokens'
import type { Scene } from '../types'

/**
 * Обложка — Architectural Assembly: одна timeline ≈ 1,4 с. Имя поднимается
 * из-под масок, красная плоскость въезжает из-за правого края, портрет идёт
 * за ней с отставанием, смысловые группы встают на место, лента проектов
 * замыкает сборку. При скролле плоскость и портрет уходят с разной скоростью.
 */
export const heroScene: Scene = (root, env) => {
	const { gsap, desktop, intro } = env
	const plane = pick(root, 'hero-plane')
	const portrait = pick(root, 'hero-portrait')

	if (intro) {
		const tl = gsap.timeline({ defaults: { ease: EASE.strong } })
		maskIn(tl, pick(root, 'hero-line'), 0)
			.from(
				plane,
				{
					x: (_index, element: Element) => beyond(gsap, element, 'right')(),
					duration: DUR.plane
				},
				0.1
			)
			.from(
				portrait,
				{
					x: (_index, element: Element) => beyond(gsap, element, 'right')(),
					duration: DUR.plane
				},
				0.22
			)
			.from(
				pick(root, 'hero-group'),
				{
					x: -NUDGE,
					opacity: 0,
					duration: DUR.small,
					ease: EASE.out,
					stagger: STAGGER.tight
				},
				0.45
			)
			.from(
				pick(root, 'hero-mark'),
				{ opacity: 0, duration: DUR.small, ease: EASE.out },
				0.8
			)
			.from(
				pick(root, 'hero-card'),
				{
					x: desktop ? 72 : 40,
					opacity: 0,
					duration: 0.5,
					ease: EASE.out,
					stagger: STAGGER.tight
				},
				0.8
			)
			.from(
				pick(root, 'hero-meta'),
				{ opacity: 0, duration: DUR.small, ease: EASE.out },
				0.85
			)
	}

	// Глубина без влияния на чтение: текст стоит, двигаются только фоновые слои.
	const depth = gsap.timeline({
		defaults: { ease: EASE.scroll },
		scrollTrigger: {
			trigger: root,
			start: 'top top',
			end: 'bottom top',
			scrub: true
		}
	})
	depth
		.to(plane, { yPercent: desktop ? 14 : 6 }, 0)
		.to(portrait, { yPercent: desktop ? 5 : 2 }, 0)
}
