import { lines, maskIn, onEnter, pick } from '../primitives'
import { DUR, EASE, NUDGE } from '../tokens'
import type { Scene } from '../types'

/**
 * Контакты — спокойный финал на светлом фоне: заголовок поднимается из-под
 * масок, следом снизу встаёт форма.
 */
export const contactScene: Scene = (root, env) => {
	const [block] = pick(root, 'contact-block')
	if (!block) return

	const title = block.querySelector('h2')
	if (title) onEnter(env, block, tl => maskIn(tl, lines(title)), 0.6)

	// Свой триггер: на телефоне форма ниже первого экрана секции и не должна проиграться за кадром.
	const [sheet] = pick(block, 'contact-sheet')
	if (sheet) {
		onEnter(env, sheet, tl =>
			tl.from(sheet, {
				y: NUDGE * 2,
				autoAlpha: 0,
				duration: DUR.plane,
				ease: EASE.strong
			})
		)
	}
}
