import { useTranslations } from 'next-intl'
import { findWork } from '@/entities/project/model/works'
import { SectionLabel } from '@/shared/ui/section-label'
import { capabilities } from '../model/capabilities'

const br = () => <br />

/** Умения строками: сначала польза, потом технологии и где это сделано. */
export function Capabilities() {
	const t = useTranslations('capabilities')
	const nav = useTranslations('nav')

	return (
		<section
			id="capabilities"
			aria-labelledby="capabilities-title"
			className="scroll-mt-(--topbar-h) border-border border-t"
		>
			<div className="px-4 py-16 lg:px-10 lg:py-20">
				<div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
					<div className="lg:col-span-6">
						<SectionLabel className="text-fg-muted">
							{nav('capabilities')}
						</SectionLabel>
						<h2
							id="capabilities-title"
							className="display-type mt-4 text-[clamp(3rem,8vw,4.25rem)] leading-[0.9]"
						>
							{t.rich('title', { br })}
						</h2>
					</div>
					<p className="max-w-[44ch] text-fg-muted lg:col-span-5 lg:col-start-8 lg:self-end">
						{t('lead')}
					</p>
				</div>
				<ul className="mt-14 border-border border-t">
					{capabilities.map(({ key, tech, proof }) => (
						<li
							key={key}
							className="grid gap-2 border-border border-b py-6 md:grid-cols-12 md:gap-8"
						>
							<h3 className="text-2xl leading-tight font-semibold md:col-span-4">
								{t(`items.${key}.name`)}
							</h3>
							<p className="text-fg md:col-span-4">{t(`items.${key}.value`)}</p>
							<dl className="label-mono grid gap-1 text-fg-muted md:col-span-4 md:grid-cols-[auto_1fr] md:gap-x-4">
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
