'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { cn } from '@/shared/lib/cn'
import { type CopyState, copyLabelKey } from '../model/copy-state'

const RESET_MS = 2400

// На красной плоскости акцент сливается с фоном — там кнопка инверсная.
const TONES = {
	default: {
		idle: 'border border-border hover:bg-fg hover:text-bg',
		done: 'bg-accent text-accent-fg'
	},
	inverse: {
		idle: 'border border-crimson-fg hover:bg-crimson-fg hover:text-crimson',
		done: 'bg-crimson-fg text-crimson'
	}
} as const

/** Копирует адрес в буфер; результат объявляется скринридеру. */
export function CopyEmail({
	email,
	tone = 'default',
	className
}: {
	email: string
	tone?: keyof typeof TONES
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
				'label-mono inline-flex h-11 items-center overflow-hidden px-4 transition-[background-color,color,scale] duration-(--dur-fast) active:scale-[0.97]',
				state === 'copied' ? TONES[tone].done : TONES[tone].idle,
				className
			)}
		>
			<span aria-live="polite">
				{/* Новый ключ — новый узел: подтверждение въезжает снизу, а не просто меняет текст. */}
				<span
					key={state}
					className={cn('inline-block', state !== 'idle' && 'copy-swap')}
				>
					{t(copyLabelKey(state))}
				</span>
			</span>
		</button>
	)
}
