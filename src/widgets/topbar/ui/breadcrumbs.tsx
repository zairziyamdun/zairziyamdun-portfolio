'use client'

import { useTranslations } from 'next-intl'
import { findProject } from '@/entities/project/model/projects'
import { Link, usePathname } from '@/shared/i18n/navigation'

/** Цепочка нужна только на страницах кейсов: на главной она ничего не сообщает. */
export function Breadcrumbs() {
	const t = useTranslations()
	const pathname = usePathname()
	const slug = pathname.match(/^\/projects\/([^/]+)$/)?.[1]
	const project = slug ? findProject(slug) : undefined
	if (!project) return null

	return (
		<nav
			aria-label={t('shell.breadcrumbs')}
			className="hidden min-w-0 lg:block"
		>
			<ol className="label-mono flex items-center gap-2 text-fg-muted">
				<li>
					<Link
						href={{ pathname: '/', hash: 'projects' }}
						className="hover:text-fg"
					>
						{t('nav.projects')}
					</Link>
				</li>
				<li aria-hidden="true">/</li>
				<li
					aria-current="page"
					className="truncate text-fg"
				>
					{project.name}
				</li>
			</ol>
		</nav>
	)
}
