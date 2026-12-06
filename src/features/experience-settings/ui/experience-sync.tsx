'use client'

import { useLayoutEffect } from 'react'
import { FLAGS, useExperience } from '../model/experience'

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
			const { mode, flags } = useExperience.getState()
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
