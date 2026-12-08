import { useTranslations } from 'next-intl'
import { cn } from '@/shared/lib/cn'

/** Сноска к звёздочке у имени: формат работы, который ищет рекрутер. */
export function HeroFootnote({
	className,
	motion
}: {
	className?: string
	/** Метка для сцены сборки обложки. */
	motion?: string
}) {
	const t = useTranslations('hero')

	return (
		<div
			data-m={motion}
			className={cn(
				'max-w-[16rem] border border-band-border bg-band/85 p-4',
				className
			)}
		>
			<p className="label-mono text-[0.75rem] leading-relaxed">
				<span
					aria-hidden="true"
					className="block text-band-accent"
				>
					*
				</span>
				{t('footnote')}
			</p>
			<span
				aria-hidden="true"
				className="label-mono mt-3 block text-band-muted"
			>
				{'///'}
			</span>
		</div>
	)
}
