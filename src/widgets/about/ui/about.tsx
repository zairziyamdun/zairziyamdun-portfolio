import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { MediaPlaceholder } from '@/shared/ui/media-placeholder'

const STEPS = ['build', 'refine', 'deliver'] as const

const flex = (chunks: ReactNode) => (
	<span
		data-a="flex"
		className="inline-block text-accent"
	>
		{chunks}
	</span>
)

/**
 * Самая эмоциональная сцена: «строгая» половина девиза выходит из-под маски
 * точно, «гибкая» — собирается из разлёта; кадр слева раскрывается шторкой.
 */
export function About() {
	const t = useTranslations('about')

	return (
		<section
			id="about"
			aria-labelledby="about-title"
			data-scene="about"
			className="grid scroll-mt-(--topbar-h) overflow-x-clip lg:grid-cols-[33fr_67fr]"
		>
			<div
				data-a="photo"
				className="min-h-56 overflow-hidden"
			>
				<div
					data-a="photo-media"
					className="h-full scale-[1.14]"
				>
					<MediaPlaceholder
						label={t('photo')}
						className="h-full min-h-56"
					/>
				</div>
			</div>
			<div className="relative grid gap-8 px-4 py-8 lg:grid-cols-[1fr_auto_1.05fr] lg:gap-0 lg:py-6 lg:pr-10 lg:pl-10">
				<span
					aria-hidden="true"
					data-a="rule"
					className="absolute inset-x-0 top-0 hidden h-px bg-border lg:block"
				/>
				<span
					aria-hidden="true"
					data-a="rule"
					className="absolute inset-x-0 bottom-0 hidden h-px bg-border lg:block"
				/>
				<div data-a="motto">
					<p
						data-a="label"
						className="label-mono text-[0.8125rem] tracking-[0.18em]"
					>
						{t('label')}
					</p>
					<h2
						id="about-title"
						data-a="title"
						className="display-type mt-3 text-[clamp(2.75rem,6vw,3.75rem)] leading-[0.92]"
					>
						{t.rich('title', { ...maskLineTags(), flex })}
					</h2>
				</div>
				<span
					aria-hidden="true"
					data-a="divider"
					className="hidden w-px bg-border lg:mx-8 lg:block"
				/>
				<ol
					data-a="steps"
					className="self-center"
				>
					{STEPS.map((key, index) => (
						<li
							key={key}
							data-a="step"
							className="relative grid grid-cols-[minmax(7.5rem,auto)_1fr] items-baseline gap-4 py-5 first:pt-0 last:pb-0"
						>
							{index > 0 ? (
								<span
									aria-hidden="true"
									data-a="step-rule"
									className="absolute inset-x-0 top-0 h-px bg-border"
								/>
							) : null}
							<h3 className="display-type r-line text-[1.5rem] tracking-normal">
								<span data-a="step-name">
									<span className="text-accent">
										{String(index + 1).padStart(2, '0')} /
									</span>{' '}
									{t(`steps.${key}.name`)}
								</span>
							</h3>
							<p
								data-a="step-text"
								className="text-[0.9375rem] leading-snug"
							>
								{t(`steps.${key}.text`)}
							</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}
