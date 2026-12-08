import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { EngineeringMorph } from './engineering-morph'

const NOTES = ['focus', 'team', 'pride', 'outside', 'taste', 'next'] as const

const flex = (chunks: ReactNode) => (
	<span className="inline-block text-accent">{chunks}</span>
)

/**
 * Обо мне: девиз «просто снаружи — инженерия внутри», затем факты о
 * характере вместо лозунгов. Слева — чертёж фасада: со скроллом его окно
 * распадается на модули, собирается в структуру и снова становится окном.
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
					data-m="morph-stage"
					className="relative overflow-hidden border border-border bg-surface text-fg-muted max-lg:aspect-[16/10] lg:sticky lg:top-[calc(var(--topbar-h)+2rem)] lg:col-span-4 lg:self-start"
				>
					<div className="h-full max-lg:-mt-[20%]">
						<EngineeringMorph />
					</div>
				</figure>

				<div className="lg:col-span-8 lg:pl-6">
					<div>
						<SectionLabel index={4}>{t('about.label')}</SectionLabel>
					</div>
					<h2
						id="about-title"
						className="display-type mt-5 text-[clamp(3.25rem,8vw,6rem)] leading-[0.88]"
					>
						{t.rich('about.title', { ...maskLineTags(), flex })}
					</h2>
					<p className="mt-8 max-w-[56ch] text-[1.1875rem] leading-relaxed text-pretty">
						{t('about.intro')}
					</p>

					<dl className="mt-12 grid sm:grid-cols-2 sm:gap-x-10">
						{NOTES.map(key => (
							<div
								key={key}
								className="relative grid content-start gap-2 py-5"
							>
								<span
									aria-hidden="true"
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
				</div>
			</div>
		</section>
	)
}
