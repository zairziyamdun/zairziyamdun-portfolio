import { lines, maskIn, onEnter, pick } from '../primitives'
import { DUR, EASE, NUDGE, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Контакты — Color Takeover, финал страницы: красная плоскость поднимается
 * снизу быстрее скролла и забирает экран; каналы связи внизу плоскости
 * открываются первыми, заголовок поднимается из-под масок, следом
 * снизу встаёт бланк сообщения.
 */
export const contactScene: Scene = (root, env) => {
	const { gsap } = env
	const [block] = pick(root, 'contact-block')
	if (!block) return

	gsap.fromTo(
		block,
		{ clipPath: 'inset(42% 0% 0% 0%)' },
		{
			clipPath: 'inset(0% 0% 0% 0%)',
			ease: EASE.scroll,
			scrollTrigger: {
				trigger: block,
				start: 'top bottom',
				// Финал страницы: на высоком экране до 30% можно не доскроллить — clamp дожимает к концу.
				end: 'clamp(top 30%)',
				scrub: SCRUB
			}
		}
	)

	const title = block.querySelector('h2')
	if (title) onEnter(env, block, tl => maskIn(tl, lines(title)), 0.4)

	// Свой триггер: на телефоне бланк ниже первого экрана секции и не должен проиграться за кадром.
	const [sheet] = pick(block, 'contact-sheet')
	if (sheet) {
		onEnter(env, sheet, tl =>
			tl.from(sheet, {
				y: NUDGE * 3,
				autoAlpha: 0,
				duration: DUR.plane,
				ease: EASE.strong
			})
		)
	}
}
