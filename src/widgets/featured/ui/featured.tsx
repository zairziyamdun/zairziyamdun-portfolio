import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import { findProject } from '@/entities/project/model/projects'
import { Link } from '@/shared/i18n/navigation'
import { formatPeriod } from '@/shared/lib/format-period'
import { ExternalLink } from '@/shared/ui/external-link'
import { Schematic } from '@/shared/ui/schematic'
import { SectionLabel } from '@/shared/ui/section-label'

const SLUG = 'opkit'
const POINTS = ['realtime', 'twoFactor', 'access', 'planning'] as const

/**
 * Главный кейс на тёмной полосе: название постерным кеглем, четыре решения
 * и схема модуля. Название и схема — общие элементы со шапкой кейса:
 * по клику они переезжают на страницу кейса, а не исчезают.
 */
export function Featured() {
	const t = useTranslations()
	const project = findProject(SLUG)
	if (!project) return null

	return (
		<section
			id="work"
			aria-labelledby="work-title"
			data-scene="featured"
			className="relative scroll-mt-(--topbar-h) overflow-x-clip text-band-fg"
		>
			<div
				aria-hidden="true"
				data-a="band"
				className="absolute inset-0 bg-band"
			/>
			<div className="relative px-4 pt-14 pb-16 sm:px-8 lg:px-10 lg:pt-16 lg:pb-20">
				<div className="relative flex items-end justify-between gap-4 pb-4">
					<span
						aria-hidden="true"
						data-a="rule"
						className="absolute inset-x-0 bottom-0 h-px bg-band-border"
					/>
					<h2
						id="work-title"
						data-a="label"
					>
						<SectionLabel
							index={1}
							accentClassName="text-band-accent"
						>
							{t('nav.work')}
						</SectionLabel>
					</h2>
					<p
						data-a="label"
						className="label-mono text-band-muted"
					>
						{t('featured.label')}
					</p>
				</div>

				<div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
					<div className="flex flex-col lg:col-span-5">
						<p
							data-a="type"
							className="label-mono text-band-muted"
						>
							{t(`projects.${SLUG}.type`)}
						</p>
						<h3 className="display-type r-line mt-4 text-[clamp(5.5rem,17vw,12rem)] leading-[0.82]">
							<span data-a="name">
								<ViewTransition
									name={`project-title-${SLUG}`}
									share="morph"
									default="none"
								>
									<span className="inline-block">{project.name}</span>
								</ViewTransition>
							</span>
						</h3>
						<p
							data-a="summary"
							className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-pretty"
						>
							{t(`projects.${SLUG}.summary`)}
						</p>
						<ol className="mt-10">
							{POINTS.map((key, index) => (
								<li
									key={key}
									data-a="point"
									className="relative grid grid-cols-[2.5rem_1fr] gap-2 py-4"
								>
									<span
										aria-hidden="true"
										data-a="point-rule"
										className="absolute inset-x-0 top-0 h-px bg-band-border"
									/>
									<span
										aria-hidden="true"
										className="label-mono pt-1 text-band-accent"
									>
										{String(index + 1).padStart(2, '0')}
									</span>
									<span className="text-base leading-snug">
										{t(`featured.points.${key}`)}
									</span>
								</li>
							))}
						</ol>
						<dl
							data-a="meta"
							className="grid grid-cols-2 gap-4 border-band-border border-t pt-5"
						>
							<div>
								<dt className="label-mono text-band-muted">{t('case.role')}</dt>
								<dd className="mt-1 text-[0.9375rem]">
									{t(`projects.${SLUG}.role`)}
								</dd>
							</div>
							<div>
								<dt className="label-mono text-band-muted">
									{t('case.period')}
								</dt>
								<dd className="mt-1 font-mono text-[0.9375rem]">
									{formatPeriod(project.period)}
								</dd>
							</div>
						</dl>
						<div
							data-a="actions"
							className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
						>
							<Link
								href={`/projects/${SLUG}`}
								className="group flex h-13 items-center gap-4 bg-crimson px-6 font-medium text-[0.875rem] text-crimson-fg uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-band-fg hover:text-band active:scale-[0.97]"
							>
								{t('actions.readCase')}
								<span
									aria-hidden="true"
									className="transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-x-1"
								>
									→
								</span>
							</Link>
							<ExternalLink
								href={project.url}
								className="u-link flex min-h-11 items-center font-mono text-[0.875rem] transition-colors duration-(--dur-micro) hover:text-band-accent"
							>
								{project.url.replace('https://', '')}
							</ExternalLink>
						</div>
					</div>

					<figure className="lg:sticky lg:top-[calc(var(--topbar-h)+2rem)] lg:col-span-7 lg:col-start-6 lg:self-start lg:pl-6">
						<div
							data-a="figure"
							className="relative overflow-hidden border border-band-border p-[6%] text-band-muted"
						>
							<ViewTransition
								name={`project-media-${SLUG}`}
								share="morph"
								default="none"
							>
								<div data-a="figure-media">
									<Schematic kind="calendar" />
								</div>
							</ViewTransition>
						</div>
						<figcaption
							data-a="caption"
							className="label-mono mt-3 text-band-muted"
						>
							{t('featured.figure')}
						</figcaption>
					</figure>
				</div>
			</div>
		</section>
	)
}
