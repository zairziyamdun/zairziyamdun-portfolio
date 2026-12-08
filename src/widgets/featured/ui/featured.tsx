import { useTranslations } from 'next-intl'
import { showcase } from '@/entities/project/model/showcase'
import { findWork } from '@/entities/project/model/works'
import { ProjectVisual } from '@/entities/project/ui/project-visual'
import { formatPeriod, type Period } from '@/shared/lib/format-period'
import { ExternalLink } from '@/shared/ui/external-link'
import { SectionLabel } from '@/shared/ui/section-label'

const SLUG = showcase.featured
const PERIOD: Period = { start: '2026-11', end: null }
const POINTS = ['pages', 'admin', 'api', 'delivery'] as const

/**
 * Главный проект на тёмной полосе: название постерным кеглем, четыре
 * решения и скриншот. Страницы кейса у проекта пока нет, поэтому главное
 * действие ведёт на сам сайт.
 */
export function Featured() {
	const t = useTranslations()
	const work = findWork(SLUG)

	return (
		<section
			id="work"
			aria-labelledby="work-title"
			data-scene="featured"
			className="relative scroll-mt-(--topbar-h) overflow-x-clip bg-band text-band-fg"
		>
			<div className="relative px-4 pt-14 pb-16 sm:px-8 lg:px-10 lg:pt-16 lg:pb-20">
				<div className="flex items-end justify-between gap-4 border-band-border border-b pb-4">
					<h2 id="work-title">
						<SectionLabel
							index={1}
							accentClassName="text-band-accent"
						>
							{t('featured.section')}
						</SectionLabel>
					</h2>
					<p className="label-mono text-band-muted">{t('featured.label')}</p>
				</div>

				<div
					data-m="feature-stage"
					className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10"
				>
					<div className="flex flex-col lg:col-span-5">
						<p className="label-mono text-band-muted">{t('featured.type')}</p>
						<h3 className="display-type mt-4 text-[clamp(4.5rem,14vw,10rem)] leading-[0.82]">
							{work.name}
						</h3>
						<p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-pretty">
							{t('featured.summary')}
						</p>
						<ol className="mt-10">
							{POINTS.map((key, index) => (
								<li
									key={key}
									className="grid grid-cols-[2.5rem_1fr] gap-2 border-band-border border-t py-4"
								>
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
						<dl className="grid grid-cols-2 gap-4 border-band-border border-t pt-5">
							<div>
								<dt className="label-mono text-band-muted">{t('case.role')}</dt>
								<dd className="mt-1 text-[0.9375rem]">{t('featured.role')}</dd>
							</div>
							<div>
								<dt className="label-mono text-band-muted">
									{t('case.period')}
								</dt>
								<dd className="mt-1 font-mono text-[0.9375rem]">
									{formatPeriod(PERIOD, t('experience.current'))}
								</dd>
							</div>
						</dl>
						<div className="mt-8">
							<ExternalLink
								href={work.url}
								className="flex h-13 w-fit items-center gap-1 bg-crimson px-6 font-medium text-[0.875rem] text-crimson-fg uppercase tracking-wide hover:bg-band-fg hover:text-band"
							>
								{t('actions.visit', { name: work.name })}
							</ExternalLink>
						</div>
					</div>

					<figure className="lg:sticky lg:top-[calc(var(--topbar-h)+2rem)] lg:col-span-7 lg:col-start-6 lg:self-start lg:pl-6">
						{/* Кадр въезжает из-за правого края, снимок внутри движется отдельно от рамки. */}
						<div
							data-m="feature-frame"
							className="overflow-hidden border border-band-border"
						>
							<ProjectVisual
								slug={SLUG}
								sizes="(min-width: 64rem) 55vw, 92vw"
							/>
						</div>
						<figcaption className="label-mono mt-3 text-band-muted">
							{t('featured.figure')}
						</figcaption>
					</figure>
				</div>
			</div>
		</section>
	)
}
