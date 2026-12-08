import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'

const LINKS = [
	{ label: 'Email', href: `mailto:${site.email}`, external: false },
	{ label: 'Telegram', href: site.telegram, external: true },
	{ label: 'LinkedIn', href: site.linkedin, external: true },
	{ label: 'GitHub', href: site.github, external: true }
] as const

/** Компактные ссылки на контакты для sidebar и мобильного меню. */
export function ContactLinks({ className }: { className?: string }) {
	return (
		<ul className={cn('grid gap-1', className)}>
			{LINKS.map(({ label, href, external }) => (
				<li key={label}>
					<a
						href={href}
						{...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
						className="label-mono inline-flex min-h-6 items-center text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg pointer-coarse:min-h-11"
					>
						{label}
						{external ? ' ↗' : ''}
					</a>
				</li>
			))}
		</ul>
	)
}
