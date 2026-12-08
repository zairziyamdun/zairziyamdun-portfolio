import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'

const LINK =
	'label-mono inline-flex items-center text-[0.75rem] text-band-fg transition-colors duration-(--dur-micro) hover:text-band-accent pointer-coarse:min-h-11'

/** Быстрые ссылки обложки: код, профиль и резюме открываются в новой вкладке. */
export function HeroLinks({ className }: { className?: string }) {
	const t = useTranslations()
	const links = [
		{ label: 'GitHub', href: site.github },
		{ label: 'LinkedIn', href: site.linkedin },
		{ label: t('actions.resume'), href: site.cvUrl }
	]

	return (
		<ul
			aria-label={t('hero.links')}
			className={cn('flex flex-wrap gap-x-6 gap-y-2', className)}
		>
			{links.map(({ label, href }) => (
				<li key={label}>
					<ExternalLink
						href={href}
						className={LINK}
					>
						{label}
					</ExternalLink>
				</li>
			))}
		</ul>
	)
}
