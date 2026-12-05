import { useTranslations } from 'next-intl'
import { ExperiencePanel } from '@/features/experience-settings/ui/experience-panel'
import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { Link } from '@/shared/i18n/navigation'
import { Monogram } from '@/shared/ui/monogram'
import { Breadcrumbs } from './breadcrumbs'
import { MobileNav } from './mobile-nav'

export function Topbar() {
	const t = useTranslations('profile')

	return (
		<header className="sticky top-0 z-10 flex h-(--topbar-h) items-center gap-3 border-b border-border bg-bg/90 px-4 backdrop-blur-sm lg:px-6">
			<MobileNav />
			{/* Без sidebar имя должно быть видно в topbar. */}
			<Link
				href="/"
				className="flex min-w-0 items-center gap-2 lg:hidden"
			>
				<Monogram />
				<span className="truncate text-sm font-medium">{t('name')}</span>
			</Link>
			<Breadcrumbs />
			<div className="ml-auto flex items-center gap-2">
				{/* На узком экране язык и тема — в мобильном меню, чтобы не было горизонтального скролла. */}
				<div className="hidden items-center gap-2 sm:flex">
					<LocaleSwitch />
					<ThemeSwitch />
				</div>
				<ExperiencePanel />
			</div>
		</header>
	)
}
