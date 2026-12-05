import { useTranslations } from 'next-intl'
import { findWork, type WorkSlug } from '@/entities/project/model/works'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'

const br = () => <br />

// Три плитки, как на эталоне; тон — заглушка под будущий кадр.
const TILES = [
	{ slug: 'opkit', tone: 'bg-band text-band-fg' },
	{ slug: 'akyl', tone: 'bg-crimson text-crimson-fg' },
	{ slug: 'minbo', tone: 'bg-band text-band-fg' }
] as const satisfies readonly { slug: WorkSlug; tone: string }[]

const TILE_TITLE =
	'display-type text-[2.25rem] after:absolute after:inset-0 lg:text-[2.5rem]'

/** Избранные проекты: заголовок слева, три тёмные плитки с подписью поверх кадра. */
export function WorkSection() {
	const t = useTranslations('work')

	return (
		<section
			id="work"
			aria-labelledby="work-title"
			className="grid scroll-mt-(--topbar-h) gap-8 px-4 py-8 lg:grid-cols-[1fr_3fr] lg:gap-10 lg:px-10 lg:py-6"
		>
			<div className="flex flex-col">
				<h2
					id="work-title"
					className="display-type text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
				>
					{t.rich('title', { br })}
				</h2>
				<div className="mt-6 flex items-end justify-between gap-4 lg:mt-auto">
					<span
						aria-hidden="true"
						className="h-1.5 w-16 bg-crimson"
					/>
					<span
						aria-hidden="true"
						className="text-[2rem] leading-none font-light"
					>
						↗
					</span>
				</div>
				<p className="mt-6 max-w-[28ch] text-[0.9375rem]">{t('lead')}</p>
			</div>
			<ul className="grid gap-4 sm:grid-cols-3">
				{TILES.map(({ slug, tone }, index) => {
					const work = findWork(slug)
					return (
						<li
							key={slug}
							className={cn(
								'hatch-dark relative flex aspect-[11/10] flex-col justify-between p-5 transition-transform duration-(--dur-standard) ease-(--ease-system) focus-within:outline-2 focus-within:outline-accent hover:-translate-y-1',
								tone
							)}
						>
							<span className="label-mono text-[0.875rem]">
								{String(index + 1).padStart(2, '0')}
							</span>
							<div>
								<h3>
									{work.caseSlug ? (
										<Link
											href={`/projects/${work.caseSlug}`}
											className={TILE_TITLE}
										>
											{work.name}
											<span aria-hidden="true"> ↗</span>
										</Link>
									) : (
										<ExternalLink
											href={work.url}
											className={TILE_TITLE}
										>
											{work.name}
										</ExternalLink>
									)}
								</h3>
								<p className="mt-2 max-w-[24ch] text-[0.9375rem] leading-snug">
									{t(`tiles.${slug}`)}
								</p>
							</div>
						</li>
					)
				})}
			</ul>
		</section>
	)
}
