'use client'

import { resolveTheme, setTheme, type Theme } from './theme'

/**
 * Смена темы «заливкой» из точки клика: новая тема раскрывается кругом
 * поверх старой через View Transitions. Без движения, без поддержки API
 * или если видимая тема не меняется — переключение мгновенное.
 */
export function switchTheme(theme: Theme, origin: Element) {
	const html = document.documentElement
	const animate =
		html.dataset.motion === 'on' &&
		html.dataset.transitions === 'on' &&
		typeof document.startViewTransition === 'function' &&
		resolveTheme(theme) !== html.dataset.theme
	if (!animate) {
		setTheme(theme)
		return
	}

	const rect = origin.getBoundingClientRect()
	const x = rect.left + rect.width / 2
	const y = rect.top + rect.height / 2
	// Радиус до самого дальнего угла: круг закрывает весь экран.
	const radius = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y)
	)
	html.style.setProperty('--theme-x', `${x}px`)
	html.style.setProperty('--theme-y', `${y}px`)
	html.style.setProperty('--theme-r', `${radius}px`)
	html.dataset.themeSwitch = ''

	const transition = document.startViewTransition(() => setTheme(theme))
	transition.finished.finally(() => {
		delete html.dataset.themeSwitch
		for (const name of ['--theme-x', '--theme-y', '--theme-r'])
			html.style.removeProperty(name)
	})
}
