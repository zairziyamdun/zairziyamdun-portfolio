import { maskIn, onEnter, pick } from '../primitives'
import { DUR, EASE, NUDGE, STAGGER } from '../tokens'
import type { Scene } from '../types'

/**
 * Путь и стек — Engineering Timeline: линия опыта заполняется скроллом, и её
 * конец всегда на одной высоте экрана с тем, что читается сейчас; названия
 * компаний поднимаются из-под масок; слои стека собираются по очереди:
 * линия слоя, номер, подпись, модули сеткой.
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

	for (const layer of pick(root, 'stack-layer'))
		onEnter(env, layer, tl => {
			tl.from(
				pick(layer, 'stack-rule'),
				{ scaleX: 0, duration: DUR.type, ease: EASE.strong },
				0
			)
			maskIn(tl, pick(layer, 'stack-index'), 0.1)
			tl.from(
				pick(layer, 'stack-meta'),
				{ x: -NUDGE, autoAlpha: 0, duration: DUR.small, ease: EASE.out },
				0.25
			)
			// Модули встают на место слева направо и сверху вниз — как монтаж панели.
			tl.from(
				pick(layer, 'stack-cell'),
				{
					clipPath: 'inset(0% 100% 0% 0%)',
					duration: DUR.small,
					ease: EASE.out,
					stagger: { each: STAGGER.tight, grid: 'auto', from: 'start' },
					clearProps: 'clipPath'
				},
				0.3
			)
		})
}
