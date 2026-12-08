import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

/** Ссылка наружу: новая вкладка и подсказка для скринридера об этом. */
export function ExternalLink({
	href,
	className,
	arrow = true,
	children
}: {
	href: string
	className?: string
	/** Без стрелки — когда внешний характер ссылки уже показан значком рядом. */
	arrow?: boolean
	children: ReactNode
}) {
	const t = useTranslations('actions')
	return (
		<a
			href={href}
			target="_blank"
			rel="noreferrer"
			className={cn('group/ext', className)}
		>
			{children}
			{arrow ? (
				<>
					<span aria-hidden="true"> </span>
					<span
						aria-hidden="true"
						className="inline-block transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover/ext:translate-x-[0.15em] group-hover/ext:-translate-y-[0.15em]"
					>
						↗
					</span>
				</>
			) : null}
			<span className="sr-only"> ({t('newTab')})</span>
		</a>
	)
}
