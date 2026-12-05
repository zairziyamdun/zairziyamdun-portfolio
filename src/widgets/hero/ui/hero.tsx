import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { maskLineTags } from '@/shared/ui/mask-lines'

const accent = (chunks: ReactNode) => (
	<span className="text-accent">{chunks}</span>
)

const FOCUS = ['development', 'design', 'product'] as const
const COORDS = ['43.2389° N', '76.8897° E'] as const

/** Обложка: слои помечены data-a, хореографию строит сцена hero (features/motion). */
export function Hero() {
	const t = useTranslations('hero')

	return (
		<section
			id="top"
			aria-labelledby="hero-title"
			data-scene="hero"
			className="relative grid overflow-hidden lg:h-[clamp(34rem,52vw,46rem)] lg:grid-cols-2"
		>
			<div className="relative z-10 flex flex-col px-4 pt-8 pb-10 lg:px-10 lg:pt-10 lg:pb-8">
				<p
					data-a="label"
					className="label-mono text-[0.8125rem] tracking-[0.18em]"
				>
					{t('label')}
				</p>
				<h1
					id="hero-title"
					className="display-type mt-8 lg:mt-10"
				>
					<span className="flex items-start gap-[2vw]">
						<span
							data-a="first"
							className="block shrink-0 text-[min(27vw,11.5rem)] lg:text-[min(15vw,11.5rem)]"
						>
							{t('firstName')}
						</span>
						{/* Звёздочка и перекрестье — маркировка разметки, как на чертеже. */}
						<span
							aria-hidden="true"
							className="flex flex-col items-center"
						>
							<span
								data-a="asterisk"
								className="block text-[min(16vw,6.5rem)] leading-[0.8] text-accent lg:text-[min(8vw,6.5rem)]"
							>
								*
							</span>
							<span className="relative mt-[min(3vw,2rem)] hidden size-[min(7vw,4.5rem)] sm:block">
								<span
									data-a="cross-y"
									className="absolute inset-y-0 left-1/2 w-px bg-fg"
								/>
								<span
									data-a="cross-x"
									className="absolute inset-x-0 top-1/2 h-px bg-fg"
								/>
							</span>
						</span>
						<span className="relative mt-[min(8vw,3.5rem)] ml-auto hidden pl-4 font-sans text-[0.875rem] leading-[1.7] font-medium tracking-wide normal-case sm:block lg:ml-4">
							<span
								aria-hidden="true"
								data-a="focus-rule"
								className="absolute inset-y-0 left-0 w-px bg-fg"
							/>
							{FOCUS.map(key => (
								<span
									key={key}
									className="r-line uppercase"
								>
									<span data-a="focus">{t(`focus.${key}`)}</span>
								</span>
							))}
						</span>
					</span>
					<span
						data-a="last"
						className="block text-[min(26vw,11.5rem)] text-accent lg:-mr-24 lg:text-[min(15vw,12rem)]"
					>
						{t('lastName')}
					</span>
				</h1>
				<div
					data-a="bottom"
					className="mt-8 grid gap-5 sm:grid-cols-[auto_auto_1fr] sm:items-start sm:gap-6 lg:mt-auto lg:pt-8"
				>
					<p
						data-a="statement"
						className="display-type text-[1.75rem] leading-[1.05] tracking-normal lg:text-[min(2.2vw,1.9rem)]"
					>
						{t.rich('statement', { ...maskLineTags(), accent })}
					</p>
					<span
						aria-hidden="true"
						data-a="arrow"
						className="hidden text-[2.5rem] leading-none font-light sm:block"
					>
						↗
					</span>
					<p
						data-a="sub"
						className="max-w-[26ch] text-[0.875rem] leading-relaxed"
					>
						{t('sub')}
					</p>
				</div>
			</div>
			<div className="relative min-h-[28rem] sm:min-h-[36rem] lg:min-h-0">
				<div
					data-a="surface-layer"
					className="absolute inset-y-6 right-4 left-[22%] lg:inset-y-4 lg:right-10 lg:left-[40%]"
				>
					<div
						data-a="surface"
						className="absolute inset-0 bg-crimson"
					/>
					<p
						data-a="coords"
						className="label-mono absolute top-6 right-6 grid justify-items-end text-[0.8125rem] leading-relaxed text-crimson-fg"
					>
						{/* Координаты «досчитываются» анимацией — скринридеру отдаём готовую строку. */}
						<span className="sr-only">{`${t('location')} ${COORDS.join(' ')}`}</span>
						<span aria-hidden="true">{t('location')}</span>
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
				{/* Заглушка вырезанного портрета: прозрачная, чтобы красный блок читался как на эталоне. */}
				<div
					data-a="portrait"
					className="absolute right-0 bottom-0 left-0 h-[88%] lg:h-[92%]"
				>
					<div
						role="img"
						aria-label={t('portrait')}
						className="grid h-full place-items-center border border-fg/40 border-dashed"
					>
						<span
							aria-hidden="true"
							className="label-mono max-w-[24ch] bg-bg px-3 py-2 text-center leading-relaxed"
						>
							[{t('portrait')}]
						</span>
					</div>
				</div>
			</div>
		</section>
	)
}
