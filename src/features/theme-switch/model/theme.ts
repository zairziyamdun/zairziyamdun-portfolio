'use client'

import { useSyncExternalStore } from 'react'

import { THEME_STORAGE_KEY, THEMES, type Theme } from './constants'

export type { Theme }
export { THEMES }

const CHANGE_EVENT = 'ps-theme-change'
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

export function readTheme(): Theme {
	try {
		const value = localStorage.getItem(THEME_STORAGE_KEY)
		return THEMES.includes(value as Theme) ? (value as Theme) : 'system'
	} catch {
		return 'system'
	}
}

/** Какая тема будет на экране: «системная» раскрывается по настройке ОС. */
export function resolveTheme(theme: Theme): 'dark' | 'light' {
	return theme === 'dark' || (theme === 'system' && darkQuery().matches)
		? 'dark'
		: 'light'
}

export function applyTheme(theme: Theme) {
	document.documentElement.dataset.theme = resolveTheme(theme)
}

export function setTheme(theme: Theme) {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme)
	} catch {
		// Приватный режим: тема действует до перезагрузки.
	}
	applyTheme(theme)
	window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(onChange: () => void) {
	const query = darkQuery()
	const onSystemChange = () => {
		if (readTheme() === 'system') applyTheme('system')
		onChange()
	}
	window.addEventListener(CHANGE_EVENT, onChange)
	window.addEventListener('storage', onChange)
	query.addEventListener('change', onSystemChange)
	return () => {
		window.removeEventListener(CHANGE_EVENT, onChange)
		window.removeEventListener('storage', onChange)
		query.removeEventListener('change', onSystemChange)
	}
}

export function useTheme(): Theme {
	return useSyncExternalStore(subscribe, readTheme, () => 'system')
}
