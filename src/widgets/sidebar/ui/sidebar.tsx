import { useTranslations } from 'next-intl'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { Monogram } from '@/shared/ui/monogram'

export function Sidebar() {
	const t = useTranslations()

	return (
		<aside className="sticky top-0 hidden h-dvh w-(--sidebar-w) shrink-0 flex-col border-r border-border lg:flex">
			<Link
				href="/"
				className="flex h-(--topbar-h) items-center gap-3 border-b border-border px-4"
			>
				<Monogram />
				<span className="leading-tight">
					<span className="block text-sm font-medium">
						{t('overview.name')}
					</span>
					<span className="label-mono block text-fg-muted">Fullstack</span>
				</span>
			</Link>

			<nav
				aria-label={t('shell.mainNav')}
				className="flex-1 p-2"
			>
				<SectionNav />
			</nav>

			<div className="grid gap-1 border-t border-border p-4 pointer-coarse:gap-0">
				<a
					href={site.github}
					target="_blank"
					rel="noreferrer"
					className="label-mono text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg pointer-coarse:py-3.5"
				>
					GitHub ↗
				</a>
				<a
					href={site.telegram}
					target="_blank"
					rel="noreferrer"
					className="label-mono text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg pointer-coarse:py-3.5"
				>
					Telegram ↗
				</a>
			</div>
		</aside>
	)
}
