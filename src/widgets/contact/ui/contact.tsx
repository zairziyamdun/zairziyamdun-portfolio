import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { Section } from '@/shared/ui/section'

export function Contact({ index }: { index: number }) {
	const t = useTranslations()
	const links = [
		{ label: 'Telegram', value: site.telegramHandle, href: site.telegram },
		{ label: 'Email', value: site.email, href: `mailto:${site.email}` },
		{
			label: 'GitHub',
			value: site.github.replace('https://', ''),
			href: site.github
		}
	]

	return (
		<Section
			id="contact"
			index={index}
			title={t('sections.contact.title')}
			lead={t('sections.contact.lead')}
		>
			<div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
				<ul className="lg:col-span-8 lg:col-start-3">
					{links.map(link => (
						<li key={link.label}>
							<a
								href={link.href}
								{...(link.href.startsWith('http')
									? { target: '_blank', rel: 'noreferrer' }
									: {})}
								className="group grid gap-1 border-t border-border py-5 transition-colors duration-(--dur-fast) hover:bg-surface sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:px-3"
							>
								<span className="label-mono text-fg-muted">{link.label}</span>
								<span className="text-xl break-all sm:text-2xl">
									{link.value}
								</span>
								<span
									aria-hidden="true"
									className="hidden text-fg-muted transition-colors duration-(--dur-fast) group-hover:text-accent sm:block"
								>
									↗
								</span>
							</a>
						</li>
					))}
					{site.cvUrl ? (
						<li>
							<a
								href={site.cvUrl}
								download
								className="grid gap-1 border-t border-border py-5 transition-colors duration-(--dur-fast) hover:bg-surface sm:grid-cols-[10rem_1fr] sm:items-baseline sm:px-3"
							>
								<span className="label-mono text-fg-muted">CV</span>
								<span className="text-xl sm:text-2xl">
									{t('profile.actions.cv')}
								</span>
							</a>
						</li>
					) : null}
				</ul>
				<dl className="border-t border-border pt-5 lg:col-span-8 lg:col-start-3">
					<dt className="label-mono text-fg-muted">
						{t('sections.contact.languagesLabel')}
					</dt>
					<dd className="mt-2">{t('sections.contact.languages')}</dd>
				</dl>
			</div>
		</Section>
	)
}
