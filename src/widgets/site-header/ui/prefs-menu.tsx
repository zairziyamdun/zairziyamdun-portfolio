import { useLocale, useTranslations } from 'next-intl'
import { SlidersIcon } from '@/shared/ui/icons'
import { PrefsPanel } from './prefs-panel'

const MENU_ID = 'prefs-menu'
const LABELS = { kk: 'KZ', ru: 'RU', en: 'EN' } as const

/**
 * Одна кнопка вместо трёх групп переключателей: шапка остаётся навигацией,
 * а не панелью инструментов. На кнопке — текущий язык, чтобы его было видно.
 */
export function PrefsMenu() {
	const t = useTranslations('shell')
	const locale = useLocale() as keyof typeof LABELS

	return (
		<div className="hidden lg:block">
			<button
				type="button"
				popoverTarget={MENU_ID}
				className="label-mono flex h-11 items-center gap-2.5 border border-border px-3 text-fg transition-colors duration-(--dur-fast) hover:border-fg"
			>
				<span aria-hidden="true">{LABELS[locale]}</span>
				<SlidersIcon />
				<span className="sr-only">{t('preferences')}</span>
			</button>
			<div
				id={MENU_ID}
				popover="auto"
				role="dialog"
				aria-label={t('preferences')}
				className="fixed inset-auto top-[calc(var(--topbar-h)+0.5rem)] right-10 m-0 max-h-[calc(100dvh-var(--topbar-h)-1rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto border border-border bg-bg p-5 text-fg shadow-[0_0.75rem_2rem_-1rem_rgb(0_0_0/0.35)]"
			>
				<PrefsPanel />
			</div>
		</div>
	)
}
