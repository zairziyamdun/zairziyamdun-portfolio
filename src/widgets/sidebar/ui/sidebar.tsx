import { useTranslations } from 'next-intl'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { Link } from '@/shared/i18n/navigation'
import { ContactLinks } from '@/shared/ui/contact-links'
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
					<span className="block text-sm font-medium">{t('profile.name')}</span>
					<span className="label-mono block text-fg-muted">Fullstack</span>
				</span>
			</Link>

			<nav
				aria-label={t('shell.mainNav')}
				className="flex-1 p-2"
			>
				<SectionNav />
			</nav>

			<div className="border-t border-border p-4">
				<p className="sr-only">{t('shell.contacts')}</p>
				<ContactLinks />
			</div>
		</aside>
	)
}
