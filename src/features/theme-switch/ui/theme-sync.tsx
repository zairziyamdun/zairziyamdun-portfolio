'use client'

import { useEffect } from 'react'
import { applyTheme, readTheme } from '../model/theme'

/**
 * Страховка раннего скрипта: на 404 Next отдаёт аварийную оболочку и рисует
 * layout в браузере, где inline-скрипт из `<head>` уже не выполняется.
 */
export function ThemeSync() {
	useEffect(() => {
		applyTheme(readTheme())
	}, [])
	return null
}
