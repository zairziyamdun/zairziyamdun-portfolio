import { useTranslations } from 'next-intl'
import { Link } from '@/shared/i18n/navigation'
import { Section } from '@/shared/ui/section'
import { layers } from '../model/layers'

/**
 * Статичная версия Architecture Explorer: работает без JS и WebGL; у каждого
 * слоя — решение из опыта и ссылка на кейс. Позже поверх ляжет 3D-сцена.
 */
export function ArchitectureSchema({ index }: { index: number }) {
	const t = useTranslations()

	return (
		<Section
			id="layers"
			index={index}
			title={t('sections.layers.title')}
			lead={t('sections.layers.lead')}
		>
			<figure className="lg:ml-[calc((100%+2rem)/12*2)]">
				<figcaption className="label-mono mb-4 text-fg-muted">
					{t('sections.layers.caption')}
				</figcaption>
				<ol className="relative grid gap-3 pl-8">
					<span
						aria-hidden="true"
						className="absolute top-6 bottom-6 left-3 w-px bg-signal"
					/>
					{layers.map(({ key, stack, caseSlug }, i) => (
						<li
							key={key}
							className="relative grid gap-3 rounded-md border border-border bg-surface p-5 lg:grid-cols-[minmax(0,14rem)_1fr] lg:gap-8"
						>
							<span
								aria-hidden="true"
								className="absolute top-7 -left-[1.5625rem] size-2 border border-signal bg-bg"
							/>
							<div>
								<div className="flex items-baseline gap-3">
									<span
										aria-hidden="true"
										className="label-mono text-fg-muted"
									>
										L{i + 1}
									</span>
									<h3 className="text-lg font-medium">
										{t(`layers.${key}.name`)}
									</h3>
								</div>
								<p className="mt-1 text-sm text-fg-muted">
									{t(`layers.${key}.description`)}
								</p>
							</div>
							<div>
								<p className="text-pretty">{t(`layers.${key}.proof`)}</p>
								<div className="mt-3 flex flex-wrap items-center justify-between gap-3">
									<ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.8125rem] text-fg-muted">
										{stack.map(item => (
											<li key={item}>{item}</li>
										))}
									</ul>
									<Link
										href={`/projects/${caseSlug}`}
										className="label-mono inline-flex min-h-6 items-center text-accent hover:underline pointer-coarse:min-h-11"
									>
										{t('sections.layers.proofLink')} →
									</Link>
								</div>
							</div>
						</li>
					))}
				</ol>
			</figure>
		</Section>
	)
}
