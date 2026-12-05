'use client'

import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { usePathname } from '@/shared/i18n/navigation'

/** На главной язык и тема — в подвале, как на эталоне; на остальных страницах — в шапке. */
export function HeaderPrefs() {
	const pathname = usePathname()
	if (pathname === '/') return null

	return (
		<div className="hidden items-center gap-2 lg:flex">
			<LocaleSwitch />
			<ThemeSwitch />
		</div>
	)
}
