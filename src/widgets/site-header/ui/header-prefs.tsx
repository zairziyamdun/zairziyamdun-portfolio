import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'

/** Язык и тема — в шапке на всех страницах; на мобильном они в меню. */
export function HeaderPrefs() {
	return (
		<div className="hidden items-center gap-2 lg:flex">
			<LocaleSwitch />
			<ThemeSwitch />
		</div>
	)
}
