'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/shared/i18n/navigation'
import { routing } from '@/shared/i18n/routing'
import { LOCALE_TRANSITION } from '@/shared/lib/view-transition'
import { encryptPage, markLocaleSwitch } from '../model/cipher-dom'

const LABELS = { kk: 'KZ', ru: 'RU', en: 'EN' } as const
const NAMES = { kk: 'Қазақша', ru: 'Русский', en: 'English' } as const

export function LocaleSwitch() {
	const t = useTranslations('locale')
	const pathname = usePathname()
	const active = useLocale()

	return (
		<nav
			aria-label={t('label')}
			className="flex items-center gap-0.5"
		>
			{routing.locales.map(locale => (
				<Link
					key={locale}
					href={pathname}
					locale={locale}
					lang={locale}
					hrefLang={locale}
					title={NAMES[locale]}
					aria-current={locale === active ? 'true' : undefined}
					// Прокрутку возвращает LocaleCipher к секции, которая была в кадре.
					scroll={false}
					// Без снимка экрана View Transition: на телефоне он тормозит смену языка.
					transitionTypes={[LOCALE_TRANSITION]}
					onClick={event => {
						if (locale === active || event.metaKey || event.ctrlKey) return
						// Меню закрывается сразу, а не при пересоздании layout: иначе шум
						// пишется в меню, и оно пропадает посреди дешифровки страницы.
						event.currentTarget
							.closest<HTMLElement>(':popover-open')
							?.hidePopover()
						markLocaleSwitch()
						// Текст уходит в шум, пока грузится новая локаль; дешифрует его LocaleCipher.
						if (document.documentElement.dataset.motion === 'on') encryptPage()
					}}
					className="label-mono grid h-8 min-w-8 place-items-center pointer-coarse:h-11 pointer-coarse:min-w-11 rounded-sm px-1.5 text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg aria-[current]:text-fg aria-[current]:underline aria-[current]:decoration-signal aria-[current]:decoration-2 aria-[current]:underline-offset-6"
				>
					{LABELS[locale]}
				</Link>
			))}
		</nav>
	)
}
