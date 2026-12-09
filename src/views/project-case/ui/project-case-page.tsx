import { useMessages, useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import type { Project } from '@/entities/project/model/projects'
import { projects } from '@/entities/project/model/projects'
import { ProjectVisual } from '@/entities/project/ui/project-visual'
import { Link } from '@/shared/i18n/navigation'
import { formatPeriod } from '@/shared/lib/format-period'
import { MORPH_SHARE } from '@/shared/lib/view-transition'
import { CaseNext } from './case-next'

export function ProjectCasePage({ project }: { project: Project }) {
	const t = useTranslations()
	const p = `projects.${project.slug}` as const
	const decisions = useMessages().projects[project.slug].decisions
	const index = projects.findIndex(item => item.slug === project.slug)
	const number = index + 1
	const next = projects[(index + 1) % projects.length]

	return (
		<>
			<article className="px-4 py-10 sm:px-8 lg:px-10 lg:py-16">
				<Link
					href="/projects"
					className="label-mono inline-flex min-h-6 items-center text-fg-muted hover:text-fg pointer-coarse:min-h-11"
				>
					← {t('case.back')}
				</Link>

				<header className="mt-8 grid gap-8 lg:grid-cols-12">
					<div className="lg:col-span-8">
						<p className="label-mono text-fg-muted">
							{String(number).padStart(2, '0')} · {t(`${p}.type`)}
						</p>
						{/* Название продолжает плитку главной: тот же объект, раскрытый полностью. */}
						<h1 className="display-type mt-4 text-[clamp(4rem,12vw,8rem)]">
							<ViewTransition
								name={`project-title-${project.slug}`}
								share={MORPH_SHARE}
								default="none"
							>
								<span className="inline-block">{project.name}</span>
							</ViewTransition>
						</h1>
						<p className="mt-6 max-w-[62ch] text-xl text-pretty">
							{t(`${p}.summary`)}
						</p>
					</div>
					<dl className="grid content-start gap-4 border-t border-border pt-4 text-base lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
						<div>
							<dt className="label-mono text-fg-muted">{t('case.role')}</dt>
							<dd className="mt-1">{t(`${p}.role`)}</dd>
						</div>
						<div>
							<dt className="label-mono text-fg-muted">{t('case.period')}</dt>
							<dd className="mt-1 font-mono">
								{formatPeriod(project.period, t('experience.current'))}
							</dd>
						</div>
						<div>
							<dt className="label-mono text-fg-muted">{t('case.site')}</dt>
							<dd className="mt-1">
								<a
									href={project.url}
									target="_blank"
									rel="noreferrer"
									className="text-accent hover:underline"
								>
									{project.url.replace('https://', '')} ↗
								</a>
							</dd>
						</div>
					</dl>
				</header>

				<div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
					{/* Кадр проекта — общий элемент с плиткой главной: переезжает сюда при переходе. */}
					<figure className="border border-border p-[4%] text-fg-muted lg:col-span-8">
						<ViewTransition
							name={`project-media-${project.slug}`}
							share={MORPH_SHARE}
							default="none"
						>
							<div>
								<ProjectVisual
									slug={project.slug}
									sizes="(min-width: 64rem) 62vw, 92vw"
								/>
							</div>
						</ViewTransition>
					</figure>
					<p className="border-signal border-l-2 pl-4 text-base text-fg-muted lg:col-span-4">
						{t('case.nda')}
					</p>
				</div>

				<section
					aria-labelledby="case-context"
					className="mt-16 grid gap-4 border-t border-border pt-8 lg:grid-cols-12 lg:gap-8"
				>
					<h2
						id="case-context"
						className="label-mono text-fg-muted lg:col-span-3"
					>
						{t('case.context')}
					</h2>
					<p className="max-w-[62ch] text-lg text-pretty lg:col-span-8">
						{t(`${p}.context`)}
					</p>
				</section>

				<section
					aria-labelledby="case-decisions"
					className="mt-16 grid gap-4 border-t border-border pt-8 lg:grid-cols-12 lg:gap-8"
				>
					<h2
						id="case-decisions"
						className="label-mono text-fg-muted lg:col-span-3"
					>
						{t('case.decisions')}
					</h2>
					<ol className="grid gap-10 lg:col-span-8">
						{Object.entries(decisions).map(([key, decision], i) => (
							<li
								key={key}
								className="grid gap-2 sm:grid-cols-[3rem_1fr]"
							>
								<span
									aria-hidden="true"
									className="label-mono pt-1.5 text-accent"
								>
									{String(i + 1).padStart(2, '0')}
								</span>
								<div>
									<h3 className="text-xl font-medium">{decision.title}</h3>
									<p className="mt-2 max-w-[62ch] text-pretty text-fg-muted">
										{decision.text}
									</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				<section
					aria-labelledby="case-stack"
					className="mt-16 grid gap-4 border-t border-border pt-8 lg:grid-cols-12 lg:gap-8"
				>
					<h2
						id="case-stack"
						className="label-mono text-fg-muted lg:col-span-3"
					>
						{t('case.stack')}
					</h2>
					<ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.9375rem] lg:col-span-8">
						{project.stack.map(item => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</section>
			</article>
			<CaseNext next={next} />
		</>
	)
}
