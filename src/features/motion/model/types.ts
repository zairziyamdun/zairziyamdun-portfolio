import type { gsap as Gsap } from 'gsap'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'
import type { SplitText as SplitTextType } from 'gsap/SplitText'

export type MotionEnv = {
	gsap: typeof Gsap
	ScrollTrigger: typeof ScrollTriggerType
	SplitText: typeof SplitTextType
	/** Широкий экран: полная хореография со слоями. */
	desktop: boolean
	/** Флаг parallax Experience Engine: связанные со скроллом смещения слоёв. */
	depth: boolean
}

/**
 * Сцена получает корень секции и строит в нём свои таймлайны. Возвращённая
 * функция вызывается при откате контекста — для того, что GSAP не откатывает сам.
 */
// biome-ignore lint/suspicious/noConfusingVoidType: большинству сцен откатывать нечего, return не нужен
export type Scene = (root: HTMLElement, env: MotionEnv) => void | (() => void)
