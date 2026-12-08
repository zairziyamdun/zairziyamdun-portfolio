import { beyond, pick, scrub } from '../primitives'
import { EASE } from '../tokens'
import type { Scene } from '../types'

/**
 * Другие проекты — Opposite Assembly: первая плоскость въезжает из-за левого
 * края, вторая — из-за правого, навстречу друг другу; снимки внутри
 * отстают от рамок. Названия и описания едут вместе с плоскостью, без своих
 * появлений.
 */
export const workScene: Scene = (root, { gsap, desktop }) => {
	const [stage] = pick(root, 'work-stage')
	const tiles = pick(root, 'work-tile')
	if (!stage || !tiles.length) return

	const assemble = (
		tl: gsap.core.Timeline,
		tile: HTMLElement,
		index: number,
		share: number
	) => {
		const side = index % 2 === 0 ? 'left' : 'right'
		const direction = side === 'left' ? 1 : -1
		tl.from(tile, { x: beyond(gsap, tile, side, share) }, 0)
		const [shot] = pick(tile, 'work-shot')
		if (shot) tl.from(shot, { xPercent: 9 * direction, scale: 1.12 }, 0)
	}

	if (desktop) {
		// Обе плоскости на одном прогрессе: они встречаются одновременно.
		const tl = gsap.timeline({
			defaults: { ease: EASE.scroll },
			scrollTrigger: scrub(stage, 'top bottom', 'top 30%')
		})
		tiles.forEach((tile, index) => {
			assemble(tl, tile, index, 1)
		})
		return
	}

	// На узком экране плитки идут столбцом: у каждой свой прогресс и короткий путь.
	tiles.forEach((tile, index) => {
		const tl = gsap.timeline({
			defaults: { ease: EASE.scroll },
			scrollTrigger: scrub(tile, 'top bottom', 'top 55%')
		})
		assemble(tl, tile, index, 0.45)
	})
}
