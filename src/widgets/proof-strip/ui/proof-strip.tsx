import Image from 'next/image'
import { useTranslations } from 'next-intl'

// Только проверяемые цифры из резюме: месяцы опыта с 05.2025, продукты и сольная платформа.
const FACTS = [
	{ value: '16', key: 'months' },
	{ value: '5', key: 'products' },
	{ value: '1', key: 'solo' }
] as const

/** Базовая линия обложки: три факта и пейзаж; числа поднимаются по знакам, кадр открывается справа. */
export function ProofStrip() {
	const t = useTranslations('proof')

	return (
		<section
			aria-labelledby="proof-title"
			data-scene="proof"
			className="relative grid lg:grid-cols-[56fr_44fr]"
		>
			<span
				aria-hidden="true"
				data-a="rule-top"
				className="absolute inset-x-0 top-0 h-px bg-border"
			/>
			<span
				aria-hidden="true"
				data-a="rule-bottom"
				className="absolute inset-x-0 bottom-0 h-px bg-border"
			/>
			<h2
				id="proof-title"
				className="sr-only"
			>
				{t('title')}
			</h2>
			<dl className="grid px-4 py-2 sm:grid-cols-3 sm:px-8 sm:py-6 lg:px-10 lg:py-5">
				{FACTS.map(({ value, key }, index) => (
					<div
						key={key}
						className="relative flex flex-row-reverse items-center justify-end gap-5 border-border py-3 not-first:border-t sm:flex-col-reverse sm:items-start sm:gap-2 sm:py-0 sm:not-first:border-t-0 sm:not-first:pl-8 lg:not-first:pl-12"
					>
						{index > 0 ? (
							<span
								aria-hidden="true"
								data-a="divider"
								className="absolute inset-y-0 left-0 hidden w-px bg-border sm:block"
							/>
						) : null}
						<dt
							data-a="caption"
							className="max-w-[18ch] text-[0.75rem] leading-tight font-medium uppercase sm:text-[0.8125rem]"
						>
							{t(key)}
						</dt>
						<dd
							data-a="number"
							className="display-type w-14 shrink-0 text-[clamp(2.5rem,5vw,3.5rem)] sm:w-auto"
						>
							{value}
						</dd>
					</div>
				))}
			</dl>
			<div
				data-a="frame"
				className="min-h-32 overflow-hidden lg:min-h-0"
			>
				<div
					data-a="frame-media"
					className="h-full"
				>
					{/* Вложенный слой нужен скрабу параллакса сцены proof. */}
					<div className="relative h-full min-h-32">
						<Image
							src="/images/mountains.webp"
							alt={t('landscape')}
							fill
							sizes="(min-width: 64rem) 44vw, 100vw"
							className="object-cover object-[50%_35%] grayscale"
						/>
					</div>
				</div>
			</div>
		</section>
	)
}
