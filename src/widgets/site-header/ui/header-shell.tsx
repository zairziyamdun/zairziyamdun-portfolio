'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '@/shared/lib/cn'
import { useHtmlFlag } from '@/shared/lib/use-html-flag'
import { type ScrollTrack, trackScroll } from '../model/scroll-direction'

/**
 * Шапка уходит при прокрутке вниз и возвращается при прокрутке вверх —
 * только при включённом движении. Не прячется, пока внутри фокус или
 * открыто меню: клавиатура и мобильное меню не теряют свою опору.
 */
export function HeaderShell({
	className,
	children
}: {
	className: string
	children: ReactNode
}) {
	const motion = useHtmlFlag('motion')
	const ref = useRef<HTMLElement>(null)
	const [hidden, setHidden] = useState(false)

	// Подписка на прокрутку окна — внешний мир; без движения шапка просто стоит.
	useEffect(() => {
		const header = ref.current
		if (!motion || !header) return
		let track: ScrollTrack = { lastY: window.scrollY, travel: 0 }
		const pinned = () =>
			header.matches(':focus-within') ||
			document.querySelector(':popover-open') !== null

		const onScroll = () => {
			const result = trackScroll(track, window.scrollY, header.offsetHeight * 2)
			track = result.track
			if (result.action === 'show') setHidden(false)
			if (result.action === 'hide' && !pinned()) setHidden(true)
		}
		const reveal = () => setHidden(false)

		window.addEventListener('scroll', onScroll, { passive: true })
		header.addEventListener('focusin', reveal)
		return () => {
			window.removeEventListener('scroll', onScroll)
			header.removeEventListener('focusin', reveal)
		}
	}, [motion])

	return (
		<header
			ref={ref}
			data-hidden={motion && hidden ? '' : undefined}
			className={cn(
				'transition-transform duration-(--dur-ui) ease-(--ease-precision) data-hidden:-translate-y-full',
				className
			)}
		>
			{children}
		</header>
	)
}
