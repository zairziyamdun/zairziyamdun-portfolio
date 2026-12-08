import { enterBatch, maskIn, onEnter, pick } from '../primitives'
import { EASE } from '../tokens'
import type { Scene } from '../types'

/**
 * Путь и стек — Engineering Timeline: линия опыта заполняется скроллом, и её
 * конец всегда на одной высоте экрана с тем, что читается сейчас; названия
 * компаний поднимаются из-под масок; колонки стека раскрываются целиком.
 */
export const experienceScene: Scene = (root, env) => {
	const { gsap, desktop } = env
	const [track] = pick(root, 'exp-track')
	const [progress] = pick(root, 'exp-progress')

	// Старт и конец на одной линии экрана: прогресс равен доле пройденной ленты.
	if (desktop && track && progress)
		gsap.fromTo(
			progress,
			{ scaleY: 0 },
			{
				scaleY: 1,
				ease: EASE.scroll,
				scrollTrigger: {
					trigger: track,
					start: 'top 60%',
					end: 'bottom 60%',
					scrub: true
				}
			}
		)

	for (const row of pick(root, 'exp-row'))
		onEnter(env, row, tl => {
			maskIn(tl, pick(row, 'exp-company'))
		})

	enterBatch(
		env,
		pick(root, 'exp-stack-col'),
		{ clipPath: 'inset(0% 0% 100% 0%)' },
		{ clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'clipPath' }
	)
}
