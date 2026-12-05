'use client'

import { useLayoutEffect } from 'react'
import { applyTheme, readTheme } from '../model/theme'

/**
 * Возвращает тему на <html> до отрисовки. Нужна там, где ранний скрипт уже
 * не помогает: при смене языка React пересоздаёт корневой layout и снимает
 * с <html> все атрибуты, а на 404 Next рисует layout прямо в браузере.
 */
export function ThemeSync() {
	useLayoutEffect(() => {
		applyTheme(readTheme())
	}, [])
	return null
}
