import { useTranslations } from 'next-intl'
import { works } from '@/entities/project/model/works'
import { Link } from '@/shared/i18n/navigation'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { ProjectList } from '@/widgets/project-list/ui/project-list'

/** Все проекты: заголовок с числом проектов, короткое вступление и сетка карточек. */
export function ProjectsPage() {
	const t = useTranslations('projectsPage')

	return (
		<article className="px-4 py-10 sm:px-8 lg:px-10 lg:py-16">
			<Link
				href="/"
				className="label-mono inline-flex min-h-6 items-center text-fg-muted hover:text-fg pointer-coarse:min-h-11"
			>
				← {t('back')}
			</Link>
			<header className="mt-8 grid gap-6 border-border border-b pb-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
				<h1 className="display-type flex items-start gap-3 text-[clamp(3.5rem,10vw,7rem)] leading-[0.86] lg:col-span-7">
					<span>{t.rich('title', maskLineTags())}</span>
					<span
						aria-hidden="true"
						className="label-mono mt-2 text-accent"
					>
						{String(works.length).padStart(2, '0')}
					</span>
				</h1>
				<p className="max-w-[48ch] text-lg leading-relaxed text-pretty lg:col-span-5">
					{t('lead')}
				</p>
			</header>
			<div className="mt-12 lg:mt-16">
				<ProjectList />
			</div>
		</article>
	)
}
