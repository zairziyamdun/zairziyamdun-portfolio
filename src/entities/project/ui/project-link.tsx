import type { ReactNode } from 'react'
import { Link } from '@/shared/i18n/navigation'
import { ExternalLink } from '@/shared/ui/external-link'
import type { Work } from '../model/works'

/**
 * Одно правило для всех карточек: есть кейс — ведёт на кейс, есть сайт —
 * открывает его в новой вкладке, нет ни того ни другого — просто текст.
 */
export function ProjectLink({
	work,
	className,
	arrow,
	children
}: {
	work: Work
	className?: string
	/** Стрелка внешней ссылки; у кейса стрелку рисует сама карточка. */
	arrow?: boolean
	children: ReactNode
}) {
	if (work.caseSlug)
		return (
			<Link
				href={`/projects/${work.caseSlug}`}
				className={className}
			>
				{children}
			</Link>
		)
	if (work.url)
		return (
			<ExternalLink
				href={work.url}
				arrow={arrow}
				className={className}
			>
				{children}
			</ExternalLink>
		)
	return <span className={className}>{children}</span>
}
