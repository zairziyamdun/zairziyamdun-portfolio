'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/shared/i18n/navigation'

export function ErrorPage({ retry }: { retry: () => void }) {
	const t = useTranslations('error')

	return (
		<section
			aria-labelledby="error-title"
			className="grid min-h-[calc(100dvh-var(--topbar-h))] content-center px-4 py-10 lg:px-10"
		>
			<p className="label-mono flex items-center gap-2 text-fg-muted">
				<span
					aria-hidden="true"
					className="size-1.5 shrink-0 bg-signal"
				/>
				{t('label')}
			</p>
			<h1
				id="error-title"
				className="mt-6 text-5xl font-medium tracking-[-0.03em] text-balance sm:text-6xl"
			>
				{t('title')}
			</h1>
			<p className="mt-6 max-w-[48ch] text-lg text-pretty text-fg-muted">
				{t('text')}
			</p>
			<div className="mt-8 flex flex-wrap gap-3">
				<button
					type="button"
					onClick={retry}
					className="inline-flex h-11 items-center rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity duration-(--dur-fast) hover:opacity-90"
				>
					{t('retry')}
				</button>
				<Link
					href="/"
					className="inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors duration-(--dur-fast) hover:bg-surface"
				>
					{t('home')}
				</Link>
			</div>
		</section>
	)
}
