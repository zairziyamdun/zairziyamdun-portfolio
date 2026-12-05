import { useTranslations } from 'next-intl'
import type { CSSProperties, ReactNode } from 'react'

const line = (index: number) => ({ '--i': index }) as CSSProperties
const br = () => <br />
const accent = (chunks: ReactNode) => (
	<span className="text-accent">{chunks}</span>
)

const FOCUS = ['development', 'design', 'product'] as const

/** Обложка по эталону: имя постерным кеглем слева, портрет на красном блоке справа. */
export function Hero() {
	const t = useTranslations('hero')

	return (
		<section
			id="top"
			aria-labelledby="hero-title"
			className="relative grid overflow-hidden lg:h-[clamp(34rem,52vw,46rem)] lg:grid-cols-2"
		>
			<div className="relative z-10 flex flex-col px-4 pt-8 pb-10 lg:px-10 lg:pt-10 lg:pb-8">
				<p className="label-mono text-[0.8125rem] tracking-[0.18em]">
					{t('label')}
				</p>
				<h1
					id="hero-title"
					className="display-type mt-8 lg:mt-10"
				>
					<span className="flex items-start gap-[2vw]">
						<span className="reveal-line block shrink-0 overflow-hidden pt-[0.06em]">
							<span
								className="block text-[min(27vw,11.5rem)] lg:text-[min(15vw,11.5rem)]"
								style={line(0)}
							>
								{t('firstName')}
							</span>
						</span>
						{/* Звёздочка и перекрестье — маркировка разметки, как на чертеже. */}
						<span
							aria-hidden="true"
							className="flex flex-col items-center"
						>
							<span className="block text-[min(16vw,6.5rem)] leading-[0.8] text-accent lg:text-[min(8vw,6.5rem)]">
								*
							</span>
							<span className="relative mt-[min(3vw,2rem)] hidden size-[min(7vw,4.5rem)] sm:block">
								<span className="absolute inset-y-0 left-1/2 w-px bg-fg" />
								<span className="absolute inset-x-0 top-1/2 h-px bg-fg" />
							</span>
						</span>
						<span className="mt-[min(8vw,3.5rem)] ml-auto hidden border-fg border-l pl-4 font-sans text-[0.875rem] leading-[1.7] font-medium tracking-wide normal-case sm:block lg:ml-4">
							{FOCUS.map(key => (
								<span
									key={key}
									className="block uppercase"
								>
									{t(`focus.${key}`)}
								</span>
							))}
						</span>
					</span>
					<span className="reveal-line block overflow-hidden pt-[0.04em] lg:-mr-24">
						<span
							className="block text-[min(26vw,11.5rem)] text-accent lg:text-[min(15vw,12rem)]"
							style={line(1)}
						>
							{t('lastName')}
						</span>
					</span>
				</h1>
				<div className="mt-8 grid gap-5 sm:grid-cols-[auto_auto_1fr] sm:items-start sm:gap-6 lg:mt-auto lg:pt-8">
					<p className="display-type text-[1.75rem] leading-[1.05] tracking-normal lg:text-[min(2.2vw,1.9rem)]">
						{t.rich('statement', { br, accent })}
					</p>
					<span
						aria-hidden="true"
						className="hidden text-[2.5rem] leading-none font-light sm:block"
					>
						↗
					</span>
					<p className="max-w-[26ch] text-[0.875rem] leading-relaxed">
						{t('sub')}
					</p>
				</div>
			</div>
			<div className="reveal-mask relative min-h-[28rem] sm:min-h-[36rem] lg:min-h-0">
				<div className="absolute inset-y-6 right-4 left-[22%] bg-crimson lg:inset-y-4 lg:right-10 lg:left-[40%]">
					<p className="label-mono absolute top-6 right-6 text-right text-[0.8125rem] leading-relaxed text-crimson-fg">
						{t('location')}
						<br />
						43.2389° N
						<br />
						76.8897° E
					</p>
				</div>
				{/* Заглушка вырезанного портрета: прозрачная, чтобы красный блок читался как на эталоне. */}
				<div
					role="img"
					aria-label={t('portrait')}
					className="absolute right-0 bottom-0 left-0 grid h-[88%] place-items-center border border-fg/40 border-dashed lg:left-0 lg:h-[92%]"
				>
					<span
						aria-hidden="true"
						className="label-mono max-w-[24ch] bg-bg px-3 py-2 text-center leading-relaxed"
					>
						[{t('portrait')}]
					</span>
				</div>
			</div>
		</section>
	)
}
