import { drawSchematic } from '../draw'
import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

// Плитки сходятся встречно: левая приходит слева, правая — справа и позже.
const FROM = [-1, 1] as const
// Глубина на скролле: правая плитка, стоящая ниже, движется быстрее.
const DEPTH = [-20, 60] as const

/**
 * Другие проекты: заголовок режется строками, красная черта прочерчивается;
 * плитки въезжают с разных сторон и открываются шторкой каждая со своего
 * края, затем в них чертятся схемы и проступают подписи.
 */
export const workScene: Scene = (root, { gsap, desktop, depth }) => {
	const q = gsap.utils.selector(root)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: root, start: 'top 75%' }
		})
		.from(q('[data-a="title"] .r-line > *'), {
			yPercent: 115,
			stagger: 0.1,
			duration: dur.editorial
		})
		.from(
			q('[data-a="bar"]'),
			{ scaleX: 0, transformOrigin: '0% 50%', ease: ease.expressive },
			0.25
		)
		.from(q('[data-a="lead"]'), { opacity: 0, y: 16, ease: ease.flow }, 0.4)

	const tiles = q('[data-a="tile"]')
	for (const [index, tile] of tiles.entries()) {
		const t = gsap.utils.selector(tile)
		const side = FROM[index] ?? 1
		const tl = gsap.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: tile, start: 'top 85%' }
		})
		tl.from(tile, {
			x: desktop ? side * 160 : 0,
			y: desktop ? 0 : 48,
			duration: dur.expressive
		})
			.from(
				t('[data-a="tile-surface"]'),
				{
					clipPath: side < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
					ease: ease.expressive,
					duration: dur.editorial
				},
				0
			)
			.from(
				t('[data-a="tile-index"], [data-a="tile-kind"]'),
				{ opacity: 0, y: -10, stagger: 0.08 },
				0.5
			)
			.from(t('[data-a="tile-title"]'), { yPercent: 110 }, 0.6)
			.from(
				t('[data-a="tile-text"]'),
				{ opacity: 0, y: 14, stagger: 0.08, ease: ease.flow },
				0.75
			)
		const media = t('[data-a="tile-media"]')[0]
		if (media) drawSchematic(tl, media, 0.45, dur.editorial)
	}

	if (!desktop || !depth) return
	for (const [index, tile] of tiles.entries()) {
		gsap.fromTo(
			tile.firstElementChild,
			{ y: -(DEPTH[index] ?? 0) / 2 },
			{
				y: (DEPTH[index] ?? 0) / 2,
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
