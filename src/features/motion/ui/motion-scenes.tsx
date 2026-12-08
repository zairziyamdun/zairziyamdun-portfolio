'use client'

import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scenes } from '../model/scenes'
import { MEDIA } from '../model/tokens'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Запускает сцены секций с data-scene. Всё создаётся внутри useGSAP и
 * gsap.matchMedia: при выключении движения, уходе со страницы или смене
 * брейкпоинта анимации откатываются вместе с инлайн-стилями.
 */
export function MotionScenes() {
	useGSAP(() => {
		const html = document.documentElement
		// Обложка собирается только при первой загрузке, пока её держит ранний скрипт.
		let intro = 'motionPending' in html.dataset
		const mm = gsap.matchMedia()

		mm.add(MEDIA, context => {
			const desktop = Boolean(context.conditions?.desktop)
			// Next держит прошлые страницы скрытыми в DOM (Activity): сцены — только у видимых секций.
			const roots = [
				...document.querySelectorAll<HTMLElement>('[data-scene]')
			].filter(root => root.checkVisibility())
			const cleanups: (() => void)[] = []
			for (const root of roots) {
				const scene = scenes[root.dataset.scene ?? '']
				// Ошибка одной сцены не должна оставить остальные секции без анимации или скрытыми.
				try {
					const cleanup = scene?.(root, { gsap, ScrollTrigger, desktop, intro })
					if (cleanup) cleanups.push(cleanup)
				} catch (error) {
					if (process.env.NODE_ENV !== 'production') console.error(error)
				}
			}
			intro = false
			// matchMedia вызывает очистку при смене брейкпоинта и при откате вместе с анимациями.
			return () => {
				for (const cleanup of cleanups) cleanup()
			}
		})
		// Флаг снимается кадром позже: повторный запуск эффекта (StrictMode) тоже должен увидеть сборку.
		const release = requestAnimationFrame(() => {
			delete html.dataset.motionPending
		})

		// Скраб догоняет скролл только по событию прокрутки: после пересчёта без неё сцена застряла бы на полпути.
		const settle = () => {
			for (const trigger of ScrollTrigger.getAll())
				if (trigger.vars.scrub) trigger.animation?.progress(trigger.progress)
		}
		ScrollTrigger.addEventListener('refresh', settle)

		// Шрифты и картинки меняют высоту секций — позиции триггеров пересчитываются.
		const refresh = () => ScrollTrigger.refresh()
		void document.fonts.ready.then(refresh)
		if (document.readyState === 'complete') refresh()
		else window.addEventListener('load', refresh, { once: true })

		return () => {
			cancelAnimationFrame(release)
			window.removeEventListener('load', refresh)
			ScrollTrigger.removeEventListener('refresh', settle)
			mm.revert()
		}
	})

	return null
}
