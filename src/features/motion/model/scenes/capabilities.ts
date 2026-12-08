import { enterBatch, lines, maskIn, onEnter, pick } from '../primitives'
import { DUR, EASE, NUDGE } from '../tokens'
import type { Scene } from '../types'

/**
 * Что я решаю — Structured Flow, спокойная секция: красная панель один раз
 * раскрывается слева, заголовок поднимается из-под масок, строки
 * компетенций встают целыми модулями с коротким сдвигом.
 */
export const capabilitiesScene: Scene = (root, env) => {
	const [panel] = pick(root, 'cap-panel')
	if (panel)
		onEnter(env, panel, tl => {
			tl.fromTo(
				panel,
				{ clipPath: 'inset(0% 100% 0% 0%)' },
				{
					clipPath: 'inset(0% 0% 0% 0%)',
					duration: DUR.plane,
					ease: EASE.strong,
					clearProps: 'clipPath'
				}
			)
			maskIn(tl, lines(panel), 0.3)
		})

	enterBatch(
		env,
		pick(root, 'cap-row'),
		{ x: -NUDGE, opacity: 0 },
		{ x: 0, opacity: 1 }
	)
}
