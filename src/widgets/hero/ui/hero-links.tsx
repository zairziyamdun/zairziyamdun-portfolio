import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { DocumentIcon, GitHubIcon, LinkedInIcon } from '@/shared/ui/icons'

const LINK =
	'group label-mono flex items-center text-[0.75rem] text-band-fg transition-colors duration-(--dur-micro) hover:text-band-accent pointer-coarse:min-h-11'

// Значок в рамке — тот же приём, что у фактов обложки: ссылки читаются одной серией.
const BOX =
	'mr-3 grid size-9 shrink-0 place-items-center border border-band-border bg-band/70 text-band-accent transition-colors duration-(--dur-fast) group-hover:border-band-fg group-hover:bg-band-fg group-hover:text-band'

/** Быстрые ссылки обложки: код, профиль и резюме открываются в новой вкладке. */
export function HeroLinks({
	className,
	motion
}: {
	className?: string
	/** Метка для сцены сборки обложки. */
	motion?: string
}) {
	const t = useTranslations()
	const links = [
		{ label: 'GitHub', href: site.github, Icon: GitHubIcon },
		{ label: 'LinkedIn', href: site.linkedin, Icon: LinkedInIcon },
		{ label: t('actions.resume'), href: site.cvUrl, Icon: DocumentIcon }
	]

	return (
		<ul
			data-m={motion}
			aria-label={t('hero.links')}
			className={cn('flex flex-wrap gap-x-6 gap-y-3', className)}
		>
			{links.map(({ label, href, Icon }) => (
				<li key={label}>
					<ExternalLink
						href={href}
						className={LINK}
						arrow={false}
					>
						<span className={BOX}>
							<Icon size={16} />
						</span>
						{label}
					</ExternalLink>
				</li>
			))}
		</ul>
	)
}
