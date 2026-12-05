import { useTranslations } from 'next-intl'
import { Link } from '@/shared/i18n/navigation'
import { formatPeriod } from '@/shared/lib/format-period'
import { ArrowIcon } from '@/shared/ui/icons'
import type { Project } from '../model/projects'

/** Строка проекта в списке: вся строка — ссылка на кейс. */
export function ProjectRow({
	project,
	index
}: {
	project: Project
	index: number
}) {
	const t = useTranslations()
	const titleId = `project-${project.slug}`

	return (
		<article
			aria-labelledby={titleId}
			className="group relative grid gap-4 border-t border-border py-8 last:border-b has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent lg:grid-cols-12 lg:gap-8"
		>
			<p className="label-mono text-fg-muted lg:col-span-2">
				{String(index).padStart(2, '0')} · {formatPeriod(project.period)}
			</p>
			<div className="lg:col-span-4">
				<h3
					id={titleId}
					className="text-2xl font-medium tracking-[-0.01em]"
				>
					<Link
						href={`/projects/${project.slug}`}
						className="after:absolute after:inset-0 focus-visible:outline-none"
					>
						{project.name}
					</Link>
				</h3>
				<p className="mt-1 text-fg-muted">
					{t(`projects.${project.slug}.type`)}
				</p>
			</div>
			<div className="lg:col-span-5">
				<p className="text-pretty">{t(`projects.${project.slug}.summary`)}</p>
				<ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.8125rem] text-fg-muted">
					{project.stack.slice(0, 6).map(item => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</div>
			<span
				aria-hidden="true"
				className="hidden items-start justify-end pt-1 text-fg-muted transition-[color,translate] duration-(--dur-fast) group-hover:translate-x-1 group-hover:text-accent lg:col-span-1 lg:flex"
			>
				<ArrowIcon size={20} />
			</span>
		</article>
	)
}
