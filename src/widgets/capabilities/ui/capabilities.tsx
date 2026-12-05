import { useTranslations } from 'next-intl'
import { findWork } from '@/entities/project/model/works'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { capabilities } from '../model/capabilities'

/** Умения строками: сначала польза, потом технологии и где это сделано. */
export function Capabilities() {
	const t = useTranslations('capabilities')
	const nav = useTranslations('nav')

	return (
		<section
			id="capabilities"
			aria-labelledby="capabilities-title"
			data-scene="capabilities"
			className="scroll-mt-(--topbar-h) overflow-x-clip border-border border-t"
		>
			<div className="px-4 py-16 lg:px-10 lg:py-20">
				<div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
					<div className="lg:col-span-6">
						<div data-a="label">
							<SectionLabel className="text-fg-muted">
								{nav('capabilities')}
							</SectionLabel>
						</div>
						<h2
							id="capabilities-title"
							data-a="title"
							className="display-type mt-4 text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
						>
							{t.rich('title', maskLineTags())}
						</h2>
					</div>
					<p
						data-a="lead"
						className="max-w-[44ch] text-fg-muted lg:col-span-5 lg:col-start-8 lg:self-end"
					>
						{t('lead')}
					</p>
				</div>
				<ul className="mt-14 border-border border-b">
					{capabilities.map(({ key, tech, proof }) => (
						<li
							key={key}
							data-a="row"
							className="group relative grid gap-2 py-6 md:grid-cols-12 md:gap-8"
						>
							<span
								aria-hidden="true"
								data-a="row-rule"
								className="absolute inset-x-0 top-0 h-px bg-border"
							/>
							<span
								aria-hidden="true"
								className="absolute top-6 left-0 h-7 w-1 origin-top scale-y-0 bg-crimson transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:scale-y-100"
							/>
							<h3
								data-a="row-name"
								className="text-2xl leading-tight font-semibold md:col-span-4"
							>
								{/* Сдвиг при наведении — на вложенном слое: CSS-переход не спорит с GSAP. */}
								<span className="block transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-4">
									{t(`items.${key}.name`)}
								</span>
							</h3>
							<p
								data-a="row-value"
								className="text-fg md:col-span-4"
							>
								{t(`items.${key}.value`)}
							</p>
							<dl
								data-a="row-meta"
								className="label-mono grid gap-1 text-fg-muted transition-colors duration-(--dur-micro) group-hover:text-fg md:col-span-4 md:grid-cols-[auto_1fr] md:gap-x-4"
							>
								<dt className="sr-only md:not-sr-only">{t('tech')}</dt>
								<dd>{tech.join(' · ')}</dd>
								<dt className="sr-only md:not-sr-only">{t('proof')}</dt>
								<dd className="text-accent">
									{proof.map(slug => findWork(slug).name).join(' · ')}
								</dd>
							</dl>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
