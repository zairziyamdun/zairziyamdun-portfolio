import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { LayersIcon, ShieldIcon, TeamIcon } from '@/shared/ui/icons'
import { HeroFootnote } from './hero-footnote'
import { HeroLinks } from './hero-links'
import { HeroVisual } from './hero-visual'
import { SelectedProjects } from './selected-projects'

// Технологии — названия, а не текст интерфейса, поэтому живут в коде.
const STACK = [
	'React / Next.js',
	'NestJS',
	'PostgreSQL',
	'TypeScript',
	'Redis / WebSocket'
] as const

// Вместо общих слов — три факта из резюме, которые рекрутер может проверить.
const PROOFS = [
	{ key: 'lead', Icon: LayersIcon },
	{ key: 'team', Icon: TeamIcon },
	{ key: 'tests', Icon: ShieldIcon }
] as const

const NAME_LINE =
	'-my-[0.06em] block overflow-hidden py-[0.06em] text-[min(15vw,7.5rem)] lg:text-[min(7.6vw,7.5rem)]'

/**
 * Обложка — тёмная полоса в обеих темах: имя, обещание результата, три
 * доказательства, два действия и лента избранных проектов внизу.
 */
export function Hero() {
	const t = useTranslations()

	return (
		<section
			id="top"
			aria-labelledby="hero-title"
			data-scene="hero"
			className="relative overflow-hidden bg-band text-band-fg"
		>
			<div className="relative grid lg:min-h-[clamp(34rem,calc(100svh-var(--topbar-h)-9rem),44rem)] lg:grid-cols-[54fr_46fr]">
				<div className="relative z-10 flex flex-col px-4 pt-8 pb-10 sm:px-8 lg:px-10 lg:pt-10 lg:pb-12">
					<p
						data-m="hero-group"
						className="flex items-center gap-4 label-mono text-[0.8125rem] tracking-[0.14em]"
					>
						<span
							aria-hidden="true"
							className="size-2 shrink-0 bg-band-accent"
						/>
						<span className="whitespace-nowrap">{t('hero.label')}</span>
						<span
							aria-hidden="true"
							className="h-px min-w-0 max-w-36 flex-1 bg-band-border"
						/>
					</p>
					<div className="relative mt-6 flex items-start justify-between gap-6 lg:mt-8">
						<h1
							id="hero-title"
							className="wide-type"
						>
							{/* Строка — маска: при сборке обложки имя поднимается из-под её границы. */}
							<span className={NAME_LINE}>
								<span
									data-m="hero-line"
									className="block"
								>
									{t('hero.firstName')}
								</span>
							</span>
							<span className={cn(NAME_LINE, 'text-band-accent')}>
								<span
									data-m="hero-line"
									className="flex items-start"
								>
									{t('hero.lastName')}
									{/* Звёздочка — сноска: её текст в рамке «Открыт к full-time». */}
									<span
										aria-hidden="true"
										className="ml-1 text-[0.5em] leading-none"
									>
										*
									</span>
								</span>
							</span>
						</h1>
						<div
							data-m="hero-group"
							className="relative mt-1 hidden shrink-0 pl-4 sm:block"
						>
							<span
								aria-hidden="true"
								className="absolute inset-y-0 left-0 w-px bg-band-border"
							/>
							<p className="sr-only">{t('hero.stack')}</p>
							<ul className="text-[0.8125rem] leading-[1.9] text-band-muted">
								{STACK.map(item => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
					<p
						data-m="hero-group"
						className="mt-6 max-w-[26ch] text-balance font-medium text-[clamp(1.25rem,1.9vw,1.625rem)] leading-snug lg:mt-8"
					>
						{t('hero.pitch')}
					</p>
					<h2 className="sr-only">{t('hero.proofs.title')}</h2>
					<ul
						data-m="hero-group"
						className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4"
					>
						{PROOFS.map(({ key, Icon }) => (
							<li
								key={key}
								className="flex items-center gap-3 text-[0.8125rem] leading-snug"
							>
								<span className="grid size-10 shrink-0 place-items-center border border-band-border text-band-accent">
									<Icon size={16} />
								</span>
								<span className="max-w-[18ch]">{t(`hero.proofs.${key}`)}</span>
							</li>
						))}
					</ul>
					<div
						data-m="hero-group"
						className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-auto lg:pt-8"
					>
						<Link
							href={{ pathname: '/', hash: 'work' }}
							className="group flex h-13 items-center gap-4 bg-band-fg px-7 font-semibold text-[0.8125rem] text-band uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-crimson hover:text-crimson-fg active:scale-[0.97]"
						>
							{t('actions.exploreWork')}
							<span
								aria-hidden="true"
								className="transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-y-0.5"
							>
								↓
							</span>
						</Link>
						<a
							href={`mailto:${site.email}`}
							className="u-link flex min-h-11 items-center gap-2 font-semibold text-[0.8125rem] uppercase tracking-wide transition-colors duration-(--dur-micro) hover:text-band-accent"
						>
							{t('actions.write')}
							<span aria-hidden="true">↗</span>
						</a>
					</div>
					{/* На узком экране сноска стоит в тексте, чтобы не закрывать портрет. */}
					<HeroFootnote
						motion="hero-group"
						className="mt-8 lg:hidden"
					/>
					<HeroLinks
						motion="hero-group"
						className="mt-6 lg:hidden"
					/>
				</div>
				<HeroVisual />
			</div>
			<SelectedProjects />
		</section>
	)
}
