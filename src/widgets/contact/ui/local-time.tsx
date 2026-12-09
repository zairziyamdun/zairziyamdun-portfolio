'use client'

import { useEffect, useState } from 'react'
import { almatyTime } from '../model/local-time'

const TICK_MS = 15_000

/**
 * Живое время в Алматы. До монтирования часов нет: страница пререндерится
 * заранее, и время сборки было бы неверным.
 */
export function LocalTime({ label }: { label: string }) {
	const [time, setTime] = useState<string | null>(null)

	// Таймер — внешний мир: часы обновляются сами, интервал снимается при уходе.
	useEffect(() => {
		const update = () => setTime(almatyTime(new Date()))
		update()
		const timer = window.setInterval(update, TICK_MS)
		return () => window.clearInterval(timer)
	}, [])

	return (
		<span className="label-mono flex items-center gap-2 whitespace-nowrap">
			<span className="hidden text-fg-muted sm:inline">{label}</span>
			<time
				suppressHydrationWarning
				className="min-w-[5ch] text-fg tabular-nums"
			>
				{time ?? '--:--'}
			</time>
			<span className="text-fg-muted">UTC+5</span>
		</span>
	)
}
