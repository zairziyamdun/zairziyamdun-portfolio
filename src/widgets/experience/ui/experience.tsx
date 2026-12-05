import { useTranslations } from 'next-intl'
import { jobs } from '@/entities/job/model/jobs'
import { formatPeriod } from '@/shared/lib/format-period'
import { SectionLabel } from '@/shared/ui/section-label'

const ROW =
	'grid gap-2 border-border border-b py-6 md:grid-cols-12 md:gap-8 md:py-8'
// Запись вне зоны чтения приглушена только при живой хореографии; без JS и в Essential — полный цвет.
const COMPANY =
	'display-type text-[clamp(2.25rem,5vw,3.5rem)] transition-colors duration-(--dur-reveal) ease-(--ease-fluid) md:col-span-4 [:root[data-motion-live]_&]:text-fg-muted [:root[data-motion-live]_[data-active]>&]:text-fg'

/** Опыт строками ведомости: компания крупно, период и роль — моно. */
export function Experience() {
	const t = useTranslations()

	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			data-scene="experience"
			className="scroll-mt-(--topbar-h) border-border border-t px-4 py-16 lg:px-10 lg:py-20"
		>
			<div data-a="label">
				<SectionLabel className="text-fg-muted">
					{t('nav.experience')}
				</SectionLabel>
			</div>
			<h2
				id="experience-title"
				data-a="title"
				className="display-type mt-4 text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
			>
				{t('experience.title')}
			</h2>
			<span
				aria-hidden="true"
				data-a="rule"
				className="mt-12 block h-px bg-fg"
			/>
			{/* Текст опыта не прячется: движется только индикатор хронологии и акцент записи в зоне чтения. */}
			<div
				data-a="timeline"
				className="relative lg:pl-10"
			>
				<span
					aria-hidden="true"
					className="absolute inset-y-0 left-0 hidden w-px bg-border lg:block"
				/>
				<span
					aria-hidden="true"
					data-a="progress"
					className="absolute inset-y-0 -left-px hidden w-0.75 origin-top bg-crimson lg:block"
				/>
				<ol>
					{jobs.map(job => (
						<li
							key={job.key}
							data-a="row"
							className={ROW}
						>
							<h3 className={COMPANY}>{job.company}</h3>
							<p className="label-mono text-fg-muted md:col-span-3 md:pt-3">
								<span className="block text-fg">
									{t(`jobs.${job.key}.role`)}
								</span>
								{formatPeriod(job.period)}
							</p>
							<p className="md:col-span-5 md:pt-2">
								{t(`jobs.${job.key}.summary`)}
							</p>
						</li>
					))}
					<li
						data-a="row"
						className={ROW}
					>
						<h3 className={COMPANY}>{t('experience.education.name')}</h3>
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
			</div>
		</section>
	)
}
