'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { cn } from '@/shared/lib/cn'
import { type CopyState, copyLabelKey } from '../model/copy-state'

const RESET_MS = 2400

/** Копирует адрес в буфер; результат объявляется скринридеру. */
export function CopyEmail({
	email,
	className
}: {
	email: string
	className?: string
}) {
	const t = useTranslations('contact')
	const [state, setState] = useState<CopyState>('idle')

	// Таймер — внешний мир: подпись возвращается к «Копировать» сама.
	useEffect(() => {
		if (state === 'idle') return
		const timer = window.setTimeout(() => setState('idle'), RESET_MS)
		return () => window.clearTimeout(timer)
	}, [state])

	async function copy() {
		try {
			await navigator.clipboard.writeText(email)
			setState('copied')
		} catch {
			setState('failed')
		}
	}

	return (
		<button
			type="button"
			onClick={copy}
			className={cn(
				'label-mono inline-flex h-11 items-center px-4 transition-colors duration-(--dur-fast)',
				state === 'copied'
					? 'bg-accent text-accent-fg'
					: 'border border-border hover:bg-fg hover:text-bg',
				className
			)}
		>
			<span aria-live="polite">{t(copyLabelKey(state))}</span>
		</button>
	)
}
