import { useTranslations } from 'next-intl'
import { MediaPlaceholder } from '@/shared/ui/media-placeholder'

const FACTS = [
	{ value: '1+', key: 'years' },
	{ value: '5', key: 'products' },
	{ value: 'E2E', key: 'e2e' }
] as const

/** Полоса фактов: три подтверждённых резюме числа и широкий кадр справа. */
export function ProofStrip() {
	const t = useTranslations('proof')

	return (
		<section
			aria-labelledby="proof-title"
			className="grid border-border border-y lg:grid-cols-[56fr_44fr]"
		>
			<h2
				id="proof-title"
				className="sr-only"
			>
				{t('title')}
			</h2>
			<dl className="grid grid-cols-3 px-4 py-6 lg:px-10 lg:py-4">
				{FACTS.map(({ value, key }) => (
					<div
						key={key}
						className="flex flex-col-reverse justify-end gap-2 border-border not-first:border-l not-first:pl-4 sm:not-first:pl-8 lg:not-first:pl-12"
					>
						<dt className="max-w-[14ch] text-[0.75rem] leading-tight font-medium uppercase sm:text-[0.8125rem]">
							{t(key)}
						</dt>
						<dd className="display-type text-[clamp(2.5rem,5vw,3.5rem)]">
							{value}
						</dd>
					</div>
				))}
			</dl>
			<MediaPlaceholder
				label={t('landscape')}
				className="min-h-32 lg:min-h-0"
			/>
		</section>
	)
}
