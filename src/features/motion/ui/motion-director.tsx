'use client'

import { useLayoutEffect } from 'react'
import { loadGsap } from '../model/load-gsap'
import { scenes } from '../model/scenes'

// Шрифты меняют метрики строк; ждём их недолго, чтобы не держать контент скрытым.
const FONT_WAIT_MS = 400
const DESKTOP = '(min-width: 64rem)'
// Если сцены так и не запустились, контент не должен остаться скрытым.
const FAILSAFE_MS = 2500

/**
 * Режиссёр движения: запускает сцены GSAP для секций с data-scene и
 * откатывает их при уходе со страницы или выключении движения. Ставится
 * последним на странице — эффект срабатывает, когда её секции уже гидрированы,
 * и SplitText не трогает разметку раньше React.
 */
export function MotionDirector() {
	// Layout-эффект: скрытие до старта сцен ставится до первой отрисовки, без вспышки.
	useLayoutEffect(() => {
		const html = document.documentElement
		if (html.dataset.motion === 'on') html.dataset.revealReady = ''
		const failsafe = setTimeout(() => {
			if (!('motionLive' in html.dataset)) delete html.dataset.revealReady
		}, FAILSAFE_MS)
		let cancelled = false
		let stop: (() => void) | undefined
		// Номер запуска: устаревший асинхронный запуск не должен строить сцены поверх нового.
		let run = 0

		const start = async () => {
			const id = ++run
			stop?.()
			stop = undefined
			if (html.dataset.motion !== 'on') {
				delete html.dataset.motionLive
				return
			}
			const { gsap, ScrollTrigger, SplitText } = await loadGsap()
			await Promise.race([
				document.fonts.ready,
				new Promise(resolve => setTimeout(resolve, FONT_WAIT_MS))
			])
			if (cancelled || id !== run || html.dataset.motion !== 'on') return

			const mm = gsap.matchMedia()
			mm.add({ desktop: DESKTOP }, context => {
				const desktop = Boolean(context.conditions?.desktop)
				const env = {
					gsap,
					ScrollTrigger,
					SplitText,
					desktop,
					depth: desktop && html.dataset.parallax === 'on'
				}
				const cleanups = [
					...document.querySelectorAll<HTMLElement>('[data-scene]')
				].map(root => scenes[root.dataset.scene ?? '']?.(root, env))
				return () => {
					for (const cleanup of cleanups) cleanup?.()
				}
			})
			html.dataset.motionLive = ''
			document.fonts.ready.then(() => {
				if (!cancelled) ScrollTrigger.refresh()
			})
			stop = () => {
				mm.revert()
				delete html.dataset.motionLive
			}
		}

		start()
		// Настройки Experience Engine меняются на лету: пересобираем сцены.
		// Синхронизация настроек при гидрации переписывает те же значения — их пропускаем.
		const observer = new MutationObserver(records => {
			const changed = records.some(
				record =>
					record.attributeName &&
					record.oldValue !== html.getAttribute(record.attributeName)
			)
			if (changed) start()
		})
		observer.observe(html, {
			attributes: true,
			attributeOldValue: true,
			attributeFilter: ['data-motion', 'data-parallax']
		})
		return () => {
			cancelled = true
			clearTimeout(failsafe)
			observer.disconnect()
			stop?.()
		}
	}, [])

	return null
}
