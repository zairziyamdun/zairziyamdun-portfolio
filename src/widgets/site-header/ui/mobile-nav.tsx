'use client'

import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { ContactLinks } from '@/shared/ui/contact-links'
import { MenuIcon } from '@/shared/ui/icons'
import { PrefsPanel } from './prefs-panel'

const MENU_ID = 'mobile-nav'

/** Мобильное меню — лист на всю высоту под шапкой: разделы крупно, ниже контакты и настройки. */
export function MobileNav() {
	const t = useTranslations('shell')
	const menu = useRef<HTMLDivElement>(null)

	return (
		<div className="lg:hidden">
			<button
				type="button"
				popoverTarget={MENU_ID}
				className="label-mono flex h-11 items-center gap-2 border border-border px-3"
			>
				<MenuIcon />
				<span className="max-[22.5rem]:sr-only">{t('openMenu')}</span>
			</button>
			<div
				ref={menu}
				id={MENU_ID}
				popover="auto"
				className="fixed inset-x-0 top-(--topbar-h) bottom-0 m-0 h-auto w-full max-w-none overflow-y-auto border-border border-t bg-bg px-4 pt-4 pb-10 text-fg sm:px-8"
			>
				<nav aria-label={t('mainNav')}>
					<SectionNav onNavigate={() => menu.current?.hidePopover()} />
				</nav>
				<div className="mt-8 grid gap-8 border-border border-t pt-6 sm:grid-cols-2">
					<div>
						<p className="label-mono text-fg-muted">{t('contacts')}</p>
						<ContactLinks className="mt-2" />
					</div>
					<PrefsPanel />
				</div>
			</div>
		</div>
	)
}
