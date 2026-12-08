import { lines, maskIn, onEnter, pick } from '../primitives'
import { EASE, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Контакты — Color Takeover, финал страницы: красная плоскость поднимается
 * снизу быстрее скролла и забирает экран; каналы связи внизу плоскости
 * открываются первыми, заголовок поднимается из-под масок последним.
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
}
