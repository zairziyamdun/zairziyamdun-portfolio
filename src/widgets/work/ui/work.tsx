import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import { findWork, type WorkSlug } from '@/entities/project/model/works'
import { ProjectVisual } from '@/entities/project/ui/project-visual'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { maskLineTags } from '@/shared/ui/mask-lines'

// Разный размер и цвет плиток — иерархия: кейс крупнее и на красном, внешний сайт — на тёмном.
const TILES = [
	{
		slug: 'akyl',
		tone: 'bg-crimson text-crimson-fg',
		lines: 'text-crimson-fg/70',
		fill: 'fill-band',
		span: 'lg:col-span-7'
	},
	{
		slug: 'minbo',
		tone: 'bg-band text-band-fg dark:outline dark:outline-band-border',
		lines: 'text-band-muted',
		fill: 'fill-crimson',
		span: 'lg:col-span-5 lg:mt-28'
	}
] as const satisfies readonly {
	slug: Exclude<WorkSlug, 'opkit'>
	tone: string
	lines: string
	fill: string
	span: string
}[]

const TILE_SIZES = '(min-width: 64rem) 50vw, (min-width: 48rem) 45vw, 90vw'

const TITLE =
	'display-type inline-flex items-baseline gap-3 text-[clamp(3rem,6vw,4.5rem)] leading-[0.86] after:absolute after:inset-0'

/** Стрелка уходит по диагонали и возвращается с противоположного угла. */
function SwapArrow({ glyph }: { glyph: string }) {
	return (
		<span
			aria-hidden="true"
			className="relative inline-block overflow-hidden text-[0.55em] leading-none"
		>
			<span className="block transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-full group-hover:-translate-y-full">
				{glyph}
			</span>
			<span className="absolute inset-0 block -translate-x-full translate-y-full transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-0">
				{glyph}
			</span>
		</span>
	)
}

/**
 * Остальные коммерческие проекты. Поведение однозначно: плитка с кейсом
 * открывает страницу кейса, плитка без кейса подписана «Внешний сайт» и
 * открывает сайт в новой вкладке.
 */
export function WorkSection() {
	const t = useTranslations('work')

	return (
		<section
			aria-labelledby="projects-title"
			data-scene="work"
			className="overflow-x-clip px-4 py-16 sm:px-8 lg:px-10 lg:py-24"
		>
			<div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
				<h2
					id="projects-title"
					data-a="title"
					className="display-type text-[clamp(3rem,8vw,5.5rem)] leading-[0.88] lg:col-span-6"
				>
					{t.rich('title', maskLineTags())}
				</h2>
				<div className="flex items-end gap-6 lg:col-span-5 lg:col-start-8">
					<span
						aria-hidden="true"
						data-a="bar"
						className="mb-2 h-1.5 w-16 shrink-0 bg-crimson"
					/>
					<p
						data-a="lead"
						className="max-w-[40ch] text-base text-fg-muted"
					>
						{t('lead')}
					</p>
				</div>
			</div>
			<ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-10">
				{TILES.map(({ slug, tone, lines, fill, span }, index) => {
					const work = findWork(slug)
					const isCase = Boolean(work.caseSlug)
					const name = (
						<ViewTransition
							name={`project-title-${slug}`}
							share="morph"
							default="none"
						>
							<span>{work.name}</span>
						</ViewTransition>
					)
					return (
						<li
							key={slug}
							data-a="tile"
							className={cn(
								'group relative focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-3',
								span
							)}
						>
							<div
								data-a="tile-surface"
								className={cn('flex h-full flex-col p-5 sm:p-7', tone)}
							>
								<div className="label-mono flex items-center justify-between gap-4">
									<span data-a="tile-index">
										{String(index + 2).padStart(2, '0')}
									</span>
									<span
										data-a="tile-kind"
										className="border border-current px-2 py-1"
									>
										{isCase ? t('kindCase') : t('kindSite')}
									</span>
								</div>
								<div
									data-a="tile-media"
									className={cn('my-8 overflow-hidden', lines)}
								>
									{/* Кадр медленно приближается при наведении — плавная физика изображения. */}
									<div className="transition-transform duration-(--dur-editorial) ease-(--ease-fluid) group-hover:scale-[1.04]">
										{work.caseSlug ? (
											<ViewTransition
												name={`project-media-${slug}`}
												share="morph"
												default="none"
											>
												<div>
													<ProjectVisual
														slug={slug}
														accent={fill}
														sizes={TILE_SIZES}
													/>
												</div>
											</ViewTransition>
										) : (
											<ProjectVisual
												slug={slug}
												accent={fill}
												sizes={TILE_SIZES}
											/>
										)}
									</div>
								</div>
								<div className="mt-auto">
									<h3 className="r-line">
										<span data-a="tile-title">
											{work.caseSlug ? (
												<Link
													href={`/projects/${work.caseSlug}`}
													className={TITLE}
												>
													{name}
													<SwapArrow glyph="→" />
												</Link>
											) : (
												<ExternalLink
													href={work.url}
													className={TITLE}
												>
													{name}
												</ExternalLink>
											)}
										</span>
									</h3>
									<p
										data-a="tile-text"
										className="mt-4 text-[1.0625rem] font-medium leading-snug"
									>
										{t(`items.${slug}.type`)}
									</p>
									<p
										data-a="tile-text"
										className="mt-2 max-w-[48ch] text-base leading-snug"
									>
										{t(`items.${slug}.note`)}
									</p>
									{isCase ? null : (
										<p
											data-a="tile-text"
											className="mt-4 font-mono text-[0.875rem]"
										>
											{work.url.replace('https://', '')}
										</p>
									)}
								</div>
							</div>
						</li>
					)
				})}
			</ul>
		</section>
	)
}
