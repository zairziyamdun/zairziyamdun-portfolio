import type { gsap as Gsap } from 'gsap'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'

export type MotionEnv = {
	gsap: typeof Gsap
	ScrollTrigger: typeof ScrollTriggerType
	/** Широкий экран: полные траектории и параллакс. */
	desktop: boolean
	/** Первая загрузка страницы: обложка собирается. При переходе внутри сайта — нет. */
	intro: boolean
}

/** Сцена строит анимации внутри корня секции; откат делает контекст GSAP. */
export type Scene = (root: HTMLElement, env: MotionEnv) => void
