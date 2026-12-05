import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

// Плитки живут на разной глубине: средняя быстрее, крайние — медленнее и встречно.
const TILE_DEPTH = [-24, 56, -8] as const

/**
 * Проекты: заголовок выходит из-под маски с наклоном, плитки уверенно
 * въезжают справа единой композицией, а кадр внутри каждой движется
 * встречно — плитка «открывает окно», а не просто появляется.
 */
export const workScene: Scene = (root, { gsap, desktop, depth }) => {
	const q = gsap.utils.selector(root)
	const tiles = q('[data-a="tile"]')

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 80%' }
		})
		.from(q('[data-a="title"] .r-line > *'), {
			yPercent: 115,
			skewY: 7,
			stagger: 0.1,
			duration: dur.editorial
		})
		.from(
			q('[data-a="bar"]'),
			{ scaleX: 0, transformOrigin: '0% 50%', ease: ease.expressive },
			0.25
		)
		.from(
			q('[data-a="arrow"]'),
			{ x: -40, y: 40, opacity: 0, ease: ease.snap },
			0.45
		)
		.from(q('[data-a="lead"]'), { opacity: 0, x: -24, ease: ease.flow }, 0.4)
		.from(
			tiles,
			{
				x: i => (desktop ? 260 + i * 140 : 0),
				y: desktop ? 0 : 60,
				stagger: 0.12,
				duration: dur.expressive
			},
			0.1
		)
		.from(
			q('[data-a="tile-surface"]'),
			{
				clipPath: desktop ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)',
				stagger: 0.12,
				ease: ease.expressive,
				duration: dur.editorial
			},
			0.1
		)
		.from(
			q('[data-a="tile-media"]'),
			{
				xPercent: desktop ? -35 : 0,
				scale: 1.3,
				stagger: 0.12,
				duration: dur.expressive
			},
			0.1
		)
		.from(
			q('[data-a="tile-index"]'),
			{ opacity: 0, y: -12, stagger: 0.12 },
			0.6
		)
		.from(q('[data-a="tile-title"]'), { yPercent: 110, stagger: 0.12 }, 0.65)
		.from(
			q('[data-a="tile-text"]'),
			{ opacity: 0, y: 16, stagger: 0.12, ease: ease.flow },
			0.8
		)

	if (!desktop || !depth) return
	for (const [index, tile] of tiles.entries()) {
		gsap.fromTo(
			tile.firstElementChild,
			{ y: -TILE_DEPTH[index] / 2 },
			{
				y: TILE_DEPTH[index] / 2,
				ease: 'none',
				immediateRender: false,
				scrollTrigger: {
					trigger: root,
					start: 'top bottom',
					end: 'bottom top',
					scrub: SCRUB
				}
			}
		)
	}
}
