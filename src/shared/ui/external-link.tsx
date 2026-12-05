import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'

/** Ссылка наружу: новая вкладка и подсказка для скринридера об этом. */
export function ExternalLink({
	href,
	className,
	children
}: {
	href: string
	className?: string
	children: ReactNode
}) {
	const t = useTranslations('actions')
	return (
		<a
			href={href}
			target="_blank"
			rel="noreferrer"
			className={className}
		>
			{children}
			<span aria-hidden="true"> ↗</span>
			<span className="sr-only"> ({t('newTab')})</span>
		</a>
	)
}
