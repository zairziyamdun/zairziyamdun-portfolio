import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { HeroFootnote } from './hero-footnote'
import { HeroLinks } from './hero-links'

/** Перекрестье разметки: декоративная метка поля, как на чертёжном листе. */
function Crosshair({
	className,
	motion
}: {
	className: string
	motion?: string
}) {
	return (
		<span
			data-m={motion}
			aria-hidden="true"
			className={className}
		>
			<span className="absolute top-1/2 left-0 h-px w-full bg-current" />
			<span className="absolute top-0 left-1/2 h-full w-px bg-current" />
		</span>
	)
}

/**
 * Правая половина обложки: портрет без фона поверх crimson-плоскости и гор,
 * город с часовым поясом; на широком экране здесь же сноска к имени.
 */
export function HeroVisual() {
	const t = useTranslations('hero')

	return (
		<div className="relative min-h-[28rem] sm:min-h-[36rem] lg:min-h-0">
			<div
				data-m="hero-plane"
				className="absolute top-4 right-4 bottom-[16%] left-[22%] bg-crimson sm:right-8 lg:top-8 lg:right-10 lg:bottom-[14%] lg:left-[30%]"
			/>
			{/* Горы — Алматы за плечом; уходят в фон к левому краю. */}
			<div
				data-m="hero-plane"
				className="absolute right-4 bottom-[16%] h-[26%] w-[46%] lg:h-[34%] [mask-image:linear-gradient(to_left,black_55%,transparent)] sm:right-8 lg:right-10 lg:bottom-[14%] lg:w-[40%]"
			>
				<Image
					src="/images/mountains.webp"
					alt=""
					fill
					sizes="(min-width: 64rem) 20vw, 45vw"
					className="object-cover object-[60%_30%] grayscale"
				/>
			</div>
			<p
				data-m="hero-mark"
				className="label-mono absolute top-8 right-8 grid justify-items-end text-[0.75rem] leading-relaxed text-crimson-fg sm:right-12 lg:top-14 lg:right-16"
			>
				<span className="sr-only">{`${t('location')} ${t('timezone')}`}</span>
				<span aria-hidden="true">{t('location')}</span>
				<span aria-hidden="true">{t('timezone')}</span>
			</p>
			<Crosshair
				motion="hero-mark"
				className="absolute top-[34%] right-10 hidden size-6 text-crimson-fg/70 sm:block lg:right-16"
			/>
			{/* Портрет — первый экран, поэтому грузится с приоритетом. */}
			<div
				data-m="hero-portrait"
				className="absolute inset-x-0 top-6 bottom-0 lg:top-4 lg:right-[6%] lg:left-[2%]"
			>
				<Image
					src="/images/portrait-cutout.webp"
					alt={t('portrait')}
					fill
					priority
					sizes="(min-width: 64rem) 42vw, 100vw"
					className="object-contain object-bottom grayscale"
				/>
			</div>
			<div
				aria-hidden="true"
				className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-band to-transparent"
			/>
			<div
				aria-hidden="true"
				className="absolute inset-y-0 left-0 hidden w-1/5 bg-gradient-to-r from-band to-transparent lg:block"
			/>
			<HeroFootnote
				motion="hero-mark"
				className="absolute hidden lg:bottom-[26%] lg:-left-4 lg:block"
			/>
			<div
				data-m="hero-mark"
				className="absolute right-10 bottom-10 hidden items-center gap-4 lg:flex"
			>
				<Crosshair className="relative block size-6 text-band-muted" />
				<HeroLinks className="flex-col gap-y-2 border border-band-border bg-band/85 p-3" />
			</div>
		</div>
	)
}
