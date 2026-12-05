import { useTranslations } from 'next-intl'
import { jobs } from '@/entities/job/model/jobs'
import { formatPeriod } from '@/shared/lib/format-period'
import { SectionLabel } from '@/shared/ui/section-label'

const ROW =
	'grid gap-2 border-border border-b py-6 md:grid-cols-12 md:gap-8 md:py-8'

/** Опыт строками ведомости: компания крупно, период и роль — моно. */
export function Experience() {
	const t = useTranslations()

	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			className="scroll-mt-(--topbar-h) border-border border-t px-4 py-16 lg:px-10 lg:py-20"
		>
			<SectionLabel className="text-fg-muted">
				{t('nav.experience')}
			</SectionLabel>
			<h2
				id="experience-title"
				className="display-type mt-4 text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
			>
				{t('experience.title')}
			</h2>
			<ol className="mt-12 border-fg border-t">
				{jobs.map(job => (
					<li
						key={job.key}
						className={ROW}
					>
						<h3 className="display-type text-[clamp(2.25rem,5vw,3.5rem)] md:col-span-4">
							{job.company}
						</h3>
						<p className="label-mono text-fg-muted md:col-span-3 md:pt-3">
							<span className="block text-fg">{t(`jobs.${job.key}.role`)}</span>
							{formatPeriod(job.period)}
						</p>
						<p className="md:col-span-5 md:pt-2">
							{t(`jobs.${job.key}.summary`)}
						</p>
					</li>
				))}
				<li className={ROW}>
					<h3 className="display-type text-[clamp(2.25rem,5vw,3.5rem)] md:col-span-4">
						{t('experience.education.name')}
					</h3>
					<p className="label-mono text-fg-muted md:col-span-3 md:pt-3">
						<span className="block text-fg">
							{t('experience.education.program')}
						</span>
						{t('experience.education.period')}
					</p>
					<p className="md:col-span-5 md:pt-2">
						{t('experience.education.summary')}
					</p>
				</li>
			</ol>
		</section>
	)
}
