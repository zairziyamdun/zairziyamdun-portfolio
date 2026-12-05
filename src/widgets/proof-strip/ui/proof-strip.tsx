import Image from 'next/image'
import { useTranslations } from 'next-intl'

const FACTS = [
	{ value: '1+', key: 'years' },
	{ value: '5', key: 'products' },
	{ value: 'E2E', key: 'e2e' }
] as const

/** Короткая пауза после обложки: числа собираются из отдельных знаков, кадр открывается справа. */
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
			<dl className="grid grid-cols-3 px-4 py-6 lg:px-10 lg:py-4">
				{FACTS.map(({ value, key }, index) => (
					<div
						key={key}
						className="relative flex flex-col-reverse justify-end gap-2 not-first:pl-4 sm:not-first:pl-8 lg:not-first:pl-12"
					>
						{index > 0 ? (
							<span
								aria-hidden="true"
								data-a="divider"
								className="absolute inset-y-0 left-0 w-px bg-border"
							/>
						) : null}
						<dt
							data-a="caption"
							className="max-w-[14ch] text-[0.75rem] leading-tight font-medium uppercase sm:text-[0.8125rem]"
						>
							{t(key)}
						</dt>
						<dd
							data-a="number"
							className="display-type text-[clamp(2.5rem,5vw,3.5rem)]"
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
