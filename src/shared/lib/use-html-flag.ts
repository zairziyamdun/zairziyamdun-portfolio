'use client'

import { useSyncExternalStore } from 'react'

/**
 * Флаг Experience Engine из data-атрибута <html> (`data-motion="on"` и др.).
 * Источник — атрибут, а не стор: его ставит ранний скрипт до первой отрисовки,
 * и он уже учитывает системное уменьшение движения.
 */
export function useHtmlFlag(flag: string) {
	return useSyncExternalStore(
		onChange => {
			const observer = new MutationObserver(onChange)
			observer.observe(document.documentElement, {
				attributes: true,
				attributeFilter: [`data-${flag}`]
			})
			return () => observer.disconnect()
		},
		() => document.documentElement.dataset[flag] === 'on',
		() => false
	)
}
