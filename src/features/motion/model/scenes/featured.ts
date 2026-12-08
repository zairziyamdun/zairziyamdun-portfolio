import { beyond, pick, scrub } from '../primitives'
import { EASE } from '../tokens'
import type { Scene } from '../types'

/**
 * Главный проект — Cinematic Reveal: кадр продукта начинает путь за правым
 * краем экрана и со скроллом встаёт в сетку; снимок внутри рамки в это время
 * отъезжает и уменьшается до 1:1 — внешнее и внутреннее движение одним жестом.
 * Текст слева стоит: акцент — на продукте.
 */
export const featuredScene: Scene = (root, { gsap, desktop }) => {
	const [stage] = pick(root, 'feature-stage')
	const [frame] = pick(root, 'feature-frame')
	if (!stage || !frame) return
	const shot = frame.querySelector('img, svg')

	const tl = gsap.timeline({
		defaults: { ease: EASE.scroll },
		scrollTrigger: scrub(stage, 'top bottom', desktop ? 'top 25%' : 'top 40%')
	})
	tl.from(frame, { x: beyond(gsap, frame, 'right', desktop ? 1 : 0.7) }, 0)
	if (shot)
		tl.from(shot, { scale: 1.22, xPercent: -7, transformOrigin: '100% 50%' }, 0)
}
