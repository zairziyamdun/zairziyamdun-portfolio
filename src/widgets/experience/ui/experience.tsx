import { useTranslations } from 'next-intl'
import { jobs } from '@/entities/job/model/jobs'
import { findProject } from '@/entities/project/model/projects'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { formatPeriod } from '@/shared/lib/format-period'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { stack } from '../model/stack'

const ROW =
	'relative grid gap-3 border-band-border border-b py-7 md:grid-cols-12 md:gap-x-8 lg:py-9'
// Запись вне зоны чтения приглушена только при живой хореографии; без JS и в Essential — полный цвет.
const COMPANY =
	'display-type text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.86] transition-colors duration-(--dur-reveal) ease-(--ease-fluid) [:root[data-motion-live]_&]:text-band-muted [:root[data-motion-live]_[data-active]_&]:text-band-fg'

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
			data-a="row"
			className={ROW}
		>
			<p className="label-mono pt-2 text-band-muted md:col-span-3">
				{entry.period}
			</p>
			<div className="md:col-span-4">
				<h3 className={COMPANY}>{entry.company}</h3>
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
			period: formatPeriod(job.period),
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
				data-a="band"
				className="absolute inset-0 bg-band"
			/>
			<div className="relative px-4 py-16 sm:px-8 lg:px-10 lg:py-24">
				<div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
					<div className="lg:col-span-7">
						<div data-a="label">
							<SectionLabel
								index={3}
								accentClassName="text-band-accent"
							>
								{t('nav.experience')}
							</SectionLabel>
						</div>
						<h2
							id="experience-title"
							data-a="title"
							className="display-type mt-5 text-[clamp(3.5rem,9vw,6.5rem)] leading-[0.86]"
						>
							{t.rich('experience.title', maskLineTags())}
						</h2>
					</div>
					<p
						data-a="lead"
						className="max-w-[36ch] text-[1.0625rem] text-band-muted lg:col-span-4 lg:col-start-9"
					>
						{t('experience.lead')}
					</p>
				</div>

				{/* Текст опыта не прячется: движется только индикатор хронологии и акцент записи в зоне чтения. */}
				<div
					data-a="timeline"
					className="relative mt-12 border-band-border border-t lg:mt-16 lg:pl-10"
				>
					<span
						aria-hidden="true"
						className="absolute inset-y-0 left-0 hidden w-px bg-band-border lg:block"
					/>
					<span
						aria-hidden="true"
						data-a="progress"
						className="absolute inset-y-0 -left-px hidden w-0.75 origin-top bg-crimson lg:block"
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

				<div className="mt-16 lg:mt-20">
					<h3
						data-a="stack-title"
						className="display-type text-[clamp(2.5rem,5vw,3.5rem)]"
					>
						{t('experience.stack.title')}
					</h3>
					<div className="mt-6 grid grid-cols-2 border-band-border border-t lg:grid-cols-4">
						{stack.map(({ key, items }, index) => (
							<div
								key={key}
								data-a="stack-group"
								className={cn(
									'relative py-6 pr-4 even:pl-6 lg:px-6 lg:first:pl-0',
									index > 1 && 'border-band-border border-t lg:border-t-0'
								)}
							>
								{/* Вертикаль между колонками: две на мобильном, четыре на десктопе. */}
								{index > 0 ? (
									<span
										aria-hidden="true"
										data-a="stack-rule"
										className={cn(
											'absolute inset-y-0 left-0 w-px bg-band-border',
											index % 2 === 0 && 'hidden lg:block'
										)}
									/>
								) : null}
								<p className="label-mono text-band-accent">
									{t(`experience.stack.${key}`)}
								</p>
								<ul className="mt-4 grid gap-1.5">
									{items.map(item => (
										<li
											key={item}
											className="r-line text-[1.125rem] font-medium lg:text-[1.25rem]"
										>
											<span data-a="stack-item">{item}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
