import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import { findWork, type WorkSlug } from '@/entities/project/model/works'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { maskLineTags } from '@/shared/ui/mask-lines'

const TILES = [
	{ slug: 'opkit', tone: 'bg-band', ink: 'text-band-fg' },
	{ slug: 'akyl', tone: 'bg-crimson', ink: 'text-crimson-fg' },
	{ slug: 'minbo', tone: 'bg-band', ink: 'text-band-fg' }
] as const satisfies readonly { slug: WorkSlug; tone: string; ink: string }[]

const TILE_TITLE =
	'display-type inline-flex items-baseline gap-2 text-[2.25rem] transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-1.5 after:absolute after:inset-0 lg:text-[2.5rem]'

/** Стрелка уходит по диагонали и возвращается с противоположного угла. */
function SwapArrow() {
	return (
		<span
			aria-hidden="true"
			className="relative inline-block overflow-hidden text-[0.8em] leading-none"
		>
			<span className="block transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-full group-hover:-translate-y-full">
				↗
			</span>
			<span className="absolute inset-0 block -translate-x-full translate-y-full transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-0">
				↗
			</span>
		</span>
	)
}

/** Избранные проекты: плитки въезжают справа композицией; название плитки продолжается в заголовке кейса. */
export function WorkSection() {
	const t = useTranslations('work')

	return (
		<section
			id="work"
			aria-labelledby="work-title"
			data-scene="work"
			className="grid scroll-mt-(--topbar-h) gap-8 overflow-x-clip px-4 py-8 lg:grid-cols-[1fr_3fr] lg:gap-10 lg:px-10 lg:py-6"
		>
			<div className="flex flex-col">
				<h2
					id="work-title"
					data-a="title"
					className="display-type text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
				>
					{t.rich('title', maskLineTags())}
				</h2>
				<div className="mt-6 flex items-end justify-between gap-4 lg:mt-auto">
					<span
						aria-hidden="true"
						data-a="bar"
						className="h-1.5 w-16 bg-crimson"
					/>
					<span
						aria-hidden="true"
						data-a="arrow"
						className="text-[2rem] leading-none font-light"
					>
						↗
					</span>
				</div>
				<p
					data-a="lead"
					className="mt-6 max-w-[28ch] text-[0.9375rem]"
				>
					{t('lead')}
				</p>
			</div>
			<ul className="grid gap-4 sm:grid-cols-3">
				{TILES.map(({ slug, tone, ink }, index) => {
					const work = findWork(slug)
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
							className="group relative aspect-[11/10] focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-3"
						>
							<div
								data-a="tile-surface"
								className={cn('absolute inset-0 overflow-hidden', tone, ink)}
							>
								<div
									data-a="tile-media"
									className="absolute -inset-[8%]"
								>
									{/* Кадр медленно приближается при наведении — плавная физика изображения. */}
									<div className="hatch-dark absolute inset-0 transition-transform duration-(--dur-editorial) ease-(--ease-fluid) group-hover:scale-[1.06]" />
								</div>
								<span
									aria-hidden="true"
									className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:scale-x-100"
								/>
							</div>
							<div
								className={cn(
									'relative flex h-full flex-col justify-between p-5',
									ink
								)}
							>
								<span
									data-a="tile-index"
									className="label-mono text-[0.875rem]"
								>
									{String(index + 1).padStart(2, '0')}
								</span>
								<div>
									<h3 className="r-line">
										<span data-a="tile-title">
											{work.caseSlug ? (
												<Link
													href={`/projects/${work.caseSlug}`}
													className={TILE_TITLE}
												>
													{name}
													<SwapArrow />
												</Link>
											) : (
												<ExternalLink
													href={work.url}
													className={TILE_TITLE}
												>
													{name}
												</ExternalLink>
											)}
										</span>
									</h3>
									<p
										data-a="tile-text"
										className="mt-2 max-w-[24ch] text-[0.9375rem] leading-snug"
									>
										{t(`tiles.${slug}`)}
									</p>
								</div>
							</div>
						</li>
					)
				})}
			</ul>
		</section>
	)
}
