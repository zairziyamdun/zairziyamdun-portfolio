import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { Schematic } from '@/shared/ui/schematic'
import { SectionLabel } from '@/shared/ui/section-label'

const NOTES = ['focus', 'team', 'pride', 'outside', 'taste', 'next'] as const

const flex = (chunks: ReactNode) => (
	<span
		data-a="flex"
		className="inline-block text-accent"
	>
		{chunks}
	</span>
)

/**
 * Обо мне: девиз «просто снаружи — инженерия внутри», затем факты о
 * характере вместо лозунгов и отзыв рекрутера. Слева — архитектурный кадр;
 * пока снимка нет, его место держит линейный чертёж фасада.
 */
export function About() {
	const t = useTranslations()

	return (
		<section
			id="about"
			aria-labelledby="about-title"
			data-scene="about"
			className="scroll-mt-(--topbar-h) overflow-x-clip px-4 py-16 sm:px-8 lg:px-10 lg:py-24"
		>
			<div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
				<figure
					aria-hidden="true"
					data-a="photo"
					className="relative overflow-hidden border border-border bg-surface text-fg-muted max-lg:aspect-[16/10] lg:sticky lg:top-[calc(var(--topbar-h)+2rem)] lg:col-span-4 lg:self-start"
				>
					<div
						data-a="photo-media"
						className="h-full max-lg:-mt-[20%]"
					>
						<Schematic kind="facade" />
					</div>
				</figure>

				<div className="lg:col-span-8 lg:pl-6">
					<div data-a="label">
						<SectionLabel index={4}>{t('about.label')}</SectionLabel>
					</div>
					<h2
						id="about-title"
						data-a="title"
						className="display-type mt-5 text-[clamp(3.25rem,8vw,6rem)] leading-[0.88]"
					>
						{t.rich('about.title', { ...maskLineTags(), flex })}
					</h2>
					<p
						data-a="intro"
						className="mt-8 max-w-[56ch] text-[1.1875rem] leading-relaxed text-pretty"
					>
						{t('about.intro')}
					</p>

					<dl className="mt-12 grid sm:grid-cols-2 sm:gap-x-10">
						{NOTES.map(key => (
							<div
								key={key}
								data-a="note"
								className="relative grid content-start gap-2 py-5"
							>
								<span
									aria-hidden="true"
									data-a="note-rule"
									className="absolute inset-x-0 top-0 h-px bg-border"
								/>
								<dt className="label-mono text-accent">
									{t(`about.notes.${key}.name`)}
								</dt>
								<dd className="text-base leading-relaxed">
									{t(`about.notes.${key}.text`)}
								</dd>
							</div>
						))}
					</dl>

					<figure
						data-a="quote"
						className="relative mt-12 pl-6 sm:pl-8"
					>
						<span
							aria-hidden="true"
							data-a="quote-bar"
							className="absolute inset-y-0 left-0 w-1.5 bg-crimson"
						/>
						<blockquote className="display-type text-[clamp(1.875rem,3.6vw,2.75rem)] leading-[1.02] tracking-normal text-balance">
							<p>{t('about.quote')}</p>
						</blockquote>
						<figcaption className="label-mono mt-4 text-fg-muted">
							— {t('about.quoteSource')}
						</figcaption>
					</figure>
				</div>
			</div>
		</section>
	)
}
