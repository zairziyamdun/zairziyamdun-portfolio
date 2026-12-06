'use client'

import { useLayoutEffect } from 'react'
import {
	FLAGS,
	MOTION_ENABLED,
	PRESETS,
	useExperience
} from '../model/experience'

/**
 * Переносит настройки Experience Engine в data-атрибуты <html>. Layout-эффект:
 * при смене языка корневой layout пересоздаётся без атрибутов, и они должны
 * вернуться до отрисовки.
 */
export function ExperienceSync() {
	useLayoutEffect(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
		const root = document.documentElement

		const write = () => {
			const state = useExperience.getState()
			const mode = MOTION_ENABLED ? state.mode : 'essential'
			const flags = MOTION_ENABLED ? state.flags : PRESETS.essential
			root.dataset.experience = mode
			for (const flag of FLAGS) root.dataset[flag] = flags[flag] ? 'on' : 'off'
		}

		// Стор уже в памяти (смена языка): пишем сразу; при первой загрузке значения поставил ранний скрипт.
		if (useExperience.persist.hasHydrated()) write()
		const unsubscribe = useExperience.subscribe(write)
		void Promise.resolve(useExperience.persist.rehydrate()).then(() => {
			useExperience.getState().applyDefault(reduced.matches)
			write()
		})

		const onReducedChange = () =>
			useExperience.getState().applyDefault(reduced.matches)
		reduced.addEventListener('change', onReducedChange)

		return () => {
			unsubscribe()
			reduced.removeEventListener('change', onReducedChange)
		}
	}, [])

	return null
}
