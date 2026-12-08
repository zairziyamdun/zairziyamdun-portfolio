'use client'

import { useLayoutEffect } from 'react'
import {
	consumeLocaleSwitch,
	decryptPage,
	isLocaleSwitch,
	restoreAnchor
} from '../model/cipher-dom'

/**
 * Стоит в корневом layout перед шапкой и страницей: смена языка пересоздаёт
 * layout, и при монтировании прокрутка возвращается к прежней секции, а
 * видимый текст нового языка дешифруется из шума. Layout-эффект этого узла
 * идёт до эффектов страницы — сцены движения уже видят верную прокрутку,
 * и всё это до первой отрисовки.
 */
export function LocaleCipher() {
	useLayoutEffect(() => {
		if (!isLocaleSwitch()) return
		restoreAnchor()
		const stop =
			document.documentElement.dataset.motion === 'on' ? decryptPage() : null
		const consume = requestAnimationFrame(consumeLocaleSwitch)
		return () => {
			cancelAnimationFrame(consume)
			stop?.()
		}
	}, [])

	return null
}
