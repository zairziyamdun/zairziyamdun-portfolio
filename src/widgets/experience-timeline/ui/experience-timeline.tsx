import { useMessages, useTranslations } from 'next-intl'
import { jobs } from '@/entities/job/model/jobs'
import { Link } from '@/shared/i18n/navigation'
import { formatPeriod } from '@/shared/lib/format-period'
import { Section } from '@/shared/ui/section'

export function ExperienceTimeline({ index }: { index: number }) {
	const t = useTranslations()
	const messages = useMessages()

	return (
		<Section
			id="experience"
			index={index}
			title={t('sections.experience.title')}
			lead={t('sections.experience.lead')}
		>
			<ol>
				{jobs.map(job => {
					const points = messages.jobs[job.key].points
					return (
						<li
							key={job.key}
							className="grid gap-3 border-t border-border py-8 last:border-b lg:grid-cols-12 lg:gap-8"
						>
							<p className="label-mono pt-1 text-fg-muted lg:col-span-2">
								{formatPeriod(job.period)}
							</p>
							<div className="lg:col-span-4">
								<h3 className="text-xl font-medium">
									{job.url ? (
										<a
											href={job.url}
											target="_blank"
											rel="noreferrer"
											className="underline decoration-border underline-offset-4 transition-colors duration-(--dur-fast) hover:decoration-accent"
										>
											{job.company}
										</a>
									) : (
										job.company
									)}
								</h3>
								<p className="mt-1 text-fg-muted">
									{t(`jobs.${job.key}.role`)}
								</p>
							</div>
							<div className="lg:col-span-6">
								<p className="text-pretty">{t(`jobs.${job.key}.summary`)}</p>
								<ul className="mt-4 grid gap-2 text-fg-muted">
									{Object.entries(points).map(([key, point]) => (
										<li
											key={key}
											className="relative pl-4 text-pretty before:absolute before:top-[0.6em] before:left-0 before:h-px before:w-2 before:bg-signal"
										>
											{point}
										</li>
									))}
								</ul>
								{job.project ? (
									<Link
										href={`/projects/${job.project}`}
										className="label-mono mt-4 inline-flex min-h-6 items-center text-accent hover:underline pointer-coarse:min-h-11"
									>
										{t('case.open')} →
									</Link>
								) : null}
							</div>
						</li>
					)
				})}
			</ol>
		</Section>
	)
}
