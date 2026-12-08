'use client'

import { resolveTheme, setTheme, type Theme } from './theme'

/** Колонн столько же, сколько слоёв маски в globals.css (`theme-blinds`). */
export const BLINDS = 8
/** Шаг волны между соседними колоннами, мс. */
const BLIND_STEP_MS = 45

/**
 * Задержка каждой колонны: волна расходится от колонны, над которой стоит
 * переключатель, — ближние закрываются раньше дальних.
 */
export function blindDelays(originX: number, width: number, count = BLINDS) {
	const origin = Math.min(
		count - 1,
		Math.max(0, Math.floor((originX / Math.max(1, width)) * count))
	)
	return Array.from(
		{ length: count },
		(_, index) => Math.abs(index - origin) * BLIND_STEP_MS
	)
}

/**
 * Смена темы «ставнями»: новая тема заходит восемью колоннами навстречу
 * друг другу — чётные сверху, нечётные снизу, волной от переключателя.
 * Без движения, без поддержки API или если видимая тема не меняется —
 * переключение мгновенное.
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
	const delays = blindDelays(rect.left + rect.width / 2, window.innerWidth)
	const names = delays.map((_, index) => `--blind-delay-${index}`)
	delays.forEach((delay, index) => {
		html.style.setProperty(names[index] ?? '', `${delay}ms`)
	})
	html.dataset.themeSwitch = ''

	const transition = document.startViewTransition(() => setTheme(theme))
	transition.finished.finally(() => {
		delete html.dataset.themeSwitch
		for (const name of names) html.style.removeProperty(name)
	})
}
