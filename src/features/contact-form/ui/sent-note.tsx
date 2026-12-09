'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

/** Экран после отправки: крупное подтверждение и путь написать ещё раз. */
export function SentNote({ onAgain }: { onAgain: () => void }) {
	const t = useTranslations('contactForm')
	const heading = useRef<HTMLHeadingElement>(null)

	// Форма исчезла вместе с фокусом — переносим его на подтверждение, чтобы скринридер его прочёл.
	useEffect(() => {
		heading.current?.focus()
	}, [])

	return (
		<div className="grid min-h-full content-center gap-6 py-6">
			<span className="label-mono text-fg-muted">{t('sentLabel')}</span>
			<h3
				ref={heading}
				tabIndex={-1}
				className="display-type text-[clamp(3rem,6vw,5.5rem)] leading-[0.86] outline-none"
			>
				{t.rich('sentTitle', {
					dot: chunks => <span className="text-accent">{chunks}</span>
				})}
			</h3>
			<p className="max-w-[44ch] text-[1.0625rem] text-fg-muted leading-relaxed">
				{t('sent')}
			</p>
			<div>
				<button
					type="button"
					onClick={onAgain}
					className="u-link inline-flex min-h-11 items-center gap-3 font-semibold text-[0.8125rem] uppercase tracking-[0.16em]"
				>
					{t('again')}
					<span aria-hidden="true">↺</span>
				</button>
			</div>
		</div>
	)
}
