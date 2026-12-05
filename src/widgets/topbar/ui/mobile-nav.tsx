'use client'

import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { ContactLinks } from '@/shared/ui/contact-links'
import { MenuIcon } from '@/shared/ui/icons'

const MENU_ID = 'mobile-nav'

export function MobileNav() {
	const t = useTranslations('shell')
	const menu = useRef<HTMLDivElement>(null)

	return (
		<div className="lg:hidden">
			<button
				type="button"
				popoverTarget={MENU_ID}
				className="grid size-8 place-items-center pointer-coarse:size-11 rounded-md border border-border"
			>
				<MenuIcon />
				<span className="sr-only">{t('openMenu')}</span>
			</button>
			<div
				ref={menu}
				id={MENU_ID}
				popover="auto"
				className="fixed inset-auto top-[calc(var(--topbar-h)+0.5rem)] left-4 m-0 w-[min(20rem,calc(100vw-2rem))] rounded-lg border border-border bg-bg p-2 text-fg"
			>
				<nav aria-label={t('mainNav')}>
					<SectionNav onNavigate={() => menu.current?.hidePopover()} />
				</nav>
				<div className="mt-2 border-t border-border px-3 pt-3">
					<p className="sr-only">{t('contacts')}</p>
					<ContactLinks />
				</div>
				<div className="mt-2 flex items-center justify-between gap-2 border-t border-border px-1 pt-3 sm:hidden">
					<LocaleSwitch />
					<ThemeSwitch />
				</div>
			</div>
		</div>
	)
}
