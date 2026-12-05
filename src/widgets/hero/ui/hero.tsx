import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { maskLineTags } from '@/shared/ui/mask-lines'

const accent = (chunks: ReactNode) => (
	<span className="text-accent">{chunks}</span>
)

const LAYERS = ['interface', 'api', 'data'] as const
const COORDS = ['43.2389° N', '76.8897° E'] as const

/**
 * Обложка: имя постерным кеглем, утверждение о пользе и два действия.
 * Звёздочка — сноска к имени, столбец справа — слои продукта, которые я
 * делаю сам; слои помечены data-a, хореографию строит сцена hero.
 */
export function Hero() {
	const t = useTranslations()

	return (
		<section
			id="top"
			aria-labelledby="hero-title"
			data-scene="hero"
			className="relative grid overflow-hidden lg:min-h-[clamp(36rem,calc(100svh-var(--topbar-h)-8rem),48rem)] lg:grid-cols-[55fr_45fr]"
		>
			<div className="relative z-10 flex flex-col px-4 pt-8 pb-10 sm:px-8 lg:px-10 lg:pt-10 lg:pb-10">
				<p
					data-a="label"
					className="label-mono text-[0.8125rem] tracking-[0.14em]"
				>
					{t('hero.label')}
				</p>
				<div className="relative mt-8 lg:mt-10">
					<h1
						id="hero-title"
						className="display-type"
					>
						<span className="flex items-start gap-[1.5vw]">
							<span
								data-a="first"
								className="block shrink-0 text-[min(27vw,11rem)] lg:text-[min(13vw,11rem)]"
							>
								{t('hero.firstName')}
							</span>
							{/* Звёздочка — сноска: её текст стоит под кнопками. */}
							<span
								aria-hidden="true"
								data-a="asterisk"
								className="block text-[min(16vw,6rem)] leading-[0.8] text-accent lg:text-[min(7vw,6rem)]"
							>
								*
							</span>
						</span>
						<span
							data-a="last"
							className="block text-[min(26vw,11rem)] text-accent lg:-mr-28 lg:text-[min(14vw,11.5rem)]"
						>
							{t('hero.lastName')}
						</span>
					</h1>
					{/* Слои продукта, которые я делаю сам, — сверху вниз, как в стеке. */}
					<div className="absolute top-[min(4vw,2.5rem)] right-0 hidden pl-4 sm:block lg:right-[4%]">
						<span
							aria-hidden="true"
							data-a="layers-rule"
							className="absolute inset-y-0 left-0 w-px bg-fg"
						/>
						<p className="sr-only">{t('hero.layers.title')}</p>
						<ol className="font-medium text-[0.875rem] uppercase leading-[1.8] tracking-wide">
							{LAYERS.map(key => (
								<li
									key={key}
									className="r-line"
								>
									<span data-a="layer">{t(`hero.layers.${key}`)}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
				<div className="mt-8 grid gap-6 lg:mt-auto lg:pt-10">
					<div className="grid gap-5 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-8">
						<p
							data-a="statement"
							className="display-type text-[clamp(1.75rem,2.4vw,2.125rem)] leading-[1.02] tracking-normal"
						>
							{t.rich('hero.statement', { ...maskLineTags(), accent })}
						</p>
						<p
							data-a="sub"
							className="max-w-[40ch] text-base leading-relaxed text-pretty"
						>
							{t('hero.sub')}
						</p>
					</div>
					<div
						data-a="actions"
						className="flex flex-wrap items-center gap-x-6 gap-y-4"
					>
						<Link
							href={{ pathname: '/', hash: 'work' }}
							className="group flex h-13 items-center gap-4 bg-fg px-6 font-medium text-[0.875rem] text-bg uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-crimson hover:text-crimson-fg active:scale-[0.97]"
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
							className="u-link flex min-h-11 items-center gap-2 font-medium text-[0.875rem] uppercase tracking-wide transition-colors duration-(--dur-micro) hover:text-accent"
						>
							{t('actions.write')}
							<span aria-hidden="true">↗</span>
						</a>
					</div>
					<p
						data-a="footnote"
						className="label-mono text-fg-muted"
					>
						<span
							aria-hidden="true"
							className="text-accent"
						>
							*{' '}
						</span>
						{t('hero.footnote')}
					</p>
				</div>
			</div>
			<div className="relative min-h-[28rem] sm:min-h-[36rem] lg:min-h-0">
				<div
					data-a="surface-layer"
					className="absolute inset-y-6 right-4 left-[22%] sm:right-8 lg:inset-y-4 lg:right-10 lg:left-[34%]"
				>
					<div
						data-a="surface"
						className="absolute inset-0 bg-crimson"
					/>
					{/* Где я и в каком часовом поясе — для удалённой работы это рабочий факт. */}
					<p
						data-a="coords"
						className="label-mono absolute top-5 right-5 grid justify-items-end text-[0.8125rem] leading-relaxed text-crimson-fg"
					>
						<span className="sr-only">{`${t('hero.location')} ${t('hero.timezone')}`}</span>
						<span aria-hidden="true">{t('hero.location')}</span>
						<span aria-hidden="true">{t('hero.timezone')}</span>
						{COORDS.map(value => (
							<span
								key={value}
								aria-hidden="true"
								data-a="coord"
							>
								{value}
							</span>
						))}
					</p>
				</div>
				{/* Портрет — первый экран, поэтому грузится с приоритетом; сверху оставлено место координатам. */}
				<div
					data-a="portrait"
					className="absolute right-0 bottom-0 left-0 h-[72%] overflow-hidden sm:right-4 lg:right-0 lg:h-[80%]"
				>
					<Image
						src="/images/portrait.webp"
						alt={t('hero.portrait')}
						fill
						priority
						sizes="(min-width: 64rem) 45vw, 90vw"
						className="object-cover object-[50%_30%] grayscale"
					/>
				</div>
			</div>
		</section>
	)
}
