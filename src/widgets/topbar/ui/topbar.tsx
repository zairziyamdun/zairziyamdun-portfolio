import { ExperiencePanel } from '@/features/experience-settings/ui/experience-panel'
import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { Breadcrumbs } from './breadcrumbs'
import { MobileNav } from './mobile-nav'

export function Topbar() {
	return (
		<header className="sticky top-0 z-10 flex h-(--topbar-h) items-center gap-3 border-b border-border bg-bg/90 px-4 backdrop-blur-sm lg:px-6">
			<MobileNav />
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
