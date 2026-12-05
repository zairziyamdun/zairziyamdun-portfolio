import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { MediaPlaceholder } from '@/shared/ui/media-placeholder'

const STEPS = ['build', 'refine', 'deliver'] as const

const br = () => <br />
const flex = (chunks: ReactNode) => (
	<span className="flex-word text-accent">{chunks}</span>
)

/** Философия: кадр слева, девиз в центре, три шага работы справа. */
export function About() {
	const t = useTranslations('about')

	return (
		<section
			id="about"
			aria-labelledby="about-title"
			className="grid scroll-mt-(--topbar-h) lg:grid-cols-[33fr_67fr]"
		>
			<MediaPlaceholder
				label={t('photo')}
				className="min-h-56"
			/>
			<div className="grid gap-8 border-border px-4 py-8 lg:my-0 lg:grid-cols-[1fr_auto_1.05fr] lg:gap-0 lg:border-y lg:py-6 lg:pr-10 lg:pl-10">
				<div>
					<p className="label-mono text-[0.8125rem] tracking-[0.18em]">
						{t('label')}
					</p>
					<h2
						id="about-title"
						className="display-type mt-3 text-[clamp(2.75rem,6vw,3.75rem)] leading-[0.92]"
					>
						{t.rich('title', { br, flex })}
					</h2>
				</div>
				<span
					aria-hidden="true"
					className="hidden w-px bg-border lg:mx-8 lg:block"
				/>
				<ol className="self-center">
					{STEPS.map((key, index) => (
						<li
							key={key}
							className="grid grid-cols-[minmax(7.5rem,auto)_1fr] items-baseline gap-4 border-border py-5 not-last:border-b first:pt-0 last:pb-0"
						>
							<h3 className="display-type text-[1.5rem] tracking-normal">
								<span className="text-accent">
									{String(index + 1).padStart(2, '0')} /
								</span>{' '}
								{t(`steps.${key}.name`)}
							</h3>
							<p className="text-[0.9375rem] leading-snug">
								{t(`steps.${key}.text`)}
							</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}
