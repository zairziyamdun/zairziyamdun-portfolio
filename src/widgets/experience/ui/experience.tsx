import { useTranslations } from 'next-intl'
import { jobs } from '@/entities/job/model/jobs'
import { findProject } from '@/entities/project/model/projects'
import { Link } from '@/shared/i18n/navigation'
import { formatPeriod } from '@/shared/lib/format-period'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { StackLayers } from './stack-layers'

const ROW =
	'relative grid gap-3 border-band-border border-b py-7 md:grid-cols-12 md:gap-x-8 lg:py-9'
// Название — маска: при появлении записи оно поднимается из-под своей границы.
const COMPANY =
	'display-type -my-[0.06em] overflow-hidden py-[0.06em] text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.86]'

type Entry = {
	key: string
	company: string
	role: string
	period: string
	summary: string
	caseSlug: string | null
}

function Row({ entry, caseLabel }: { entry: Entry; caseLabel: string }) {
	const project = entry.caseSlug ? findProject(entry.caseSlug) : undefined
	return (
		<li
			data-m="exp-row"
			className={ROW}
		>
			<p className="label-mono pt-2 text-band-muted md:col-span-3">
				{entry.period}
			</p>
			<div className="md:col-span-4">
				<h3 className={COMPANY}>
					<span
						data-m="exp-company"
						className="block"
					>
						{entry.company}
					</span>
				</h3>
				<p className="label-mono mt-3 text-band-accent">{entry.role}</p>
			</div>
			<div className="md:col-span-5 md:pt-1">
				<p className="max-w-[52ch] text-base leading-relaxed">
					{entry.summary}
				</p>
				{project ? (
					<Link
						href={`/projects/${project.slug}`}
						className="u-link mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-[0.875rem] uppercase tracking-wide transition-colors duration-(--dur-micro) hover:text-band-accent"
					>
						{caseLabel} · {project.name}
						<span aria-hidden="true">→</span>
					</Link>
				) : null}
			</div>
		</li>
	)
}

/**
 * Путь и стек на тёмной полосе: записи ведомостью — период, компания
 * крупно, что сделано; стек — спецификацией по слоям продукта.
 */
export function Experience() {
	const t = useTranslations()
	const entries: Entry[] = [
		...jobs.map(job => ({
			key: job.key,
			company: job.company,
			role: t(`jobs.${job.key}.role`),
			period: formatPeriod(job.period, t('experience.current')),
			summary: t(`jobs.${job.key}.summary`),
			caseSlug: job.project
		})),
		{
			key: 'education',
			company: t('experience.education.name'),
			role: t('experience.education.program'),
			period: t('experience.education.period'),
			summary: t('experience.education.summary'),
			caseSlug: null
		}
	]

	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			data-scene="experience"
			className="relative scroll-mt-(--topbar-h) overflow-x-clip text-band-fg"
		>
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-band"
			/>
			<div className="relative px-4 py-16 sm:px-8 lg:px-10 lg:py-24">
				<div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
					<div className="lg:col-span-7">
						<div>
							<SectionLabel
								index={3}
								accentClassName="text-band-accent"
							>
								{t('nav.experience')}
							</SectionLabel>
						</div>
						<h2
							id="experience-title"
							className="display-type mt-5 text-[clamp(3.5rem,9vw,6.5rem)] leading-[0.86]"
						>
							{t.rich('experience.title', maskLineTags())}
						</h2>
					</div>
					<p className="max-w-[36ch] text-[1.0625rem] text-band-muted lg:col-span-4 lg:col-start-9">
						{t('experience.lead')}
					</p>
				</div>

				<div
					data-m="exp-track"
					className="relative mt-12 border-band-border border-t lg:mt-16 lg:pl-10"
				>
					<span
						aria-hidden="true"
						className="absolute inset-y-0 left-0 hidden w-px bg-band-border lg:block"
					/>
					{/* Пройденный путь: линия заполняется до записи, которая сейчас на уровне чтения. */}
					<span
						aria-hidden="true"
						data-m="exp-progress"
						className="absolute inset-y-0 left-0 hidden w-px origin-top bg-band-accent [transform:scaleY(0)] lg:block"
					/>
					<ol>
						{entries.map(entry => (
							<Row
								key={entry.key}
								entry={entry}
								caseLabel={t('case.open')}
							/>
						))}
					</ol>
				</div>

				<StackLayers />
			</div>
		</section>
	)
}
