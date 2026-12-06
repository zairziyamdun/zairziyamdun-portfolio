import { useTranslations } from 'next-intl'
import { MOTION_ENABLED } from '@/features/experience-settings/model/experience'
import { ExperienceModes } from '@/features/experience-settings/ui/experience-modes'
import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { cn } from '@/shared/lib/cn'

/** Язык, тема и (когда она есть) анимация одним блоком: в шапке это поповер, на мобильном — часть меню. */
export function PrefsPanel({ className }: { className?: string }) {
	const t = useTranslations()

	return (
		<div className={cn('grid gap-6', className)}>
			<div className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="label-mono text-fg-muted">{t('locale.label')}</p>
					<div className="mt-2 -ml-1.5">
						<LocaleSwitch />
					</div>
				</div>
				<div>
					<p className="label-mono text-fg-muted">{t('theme.label')}</p>
					<div className="mt-2">
						<ThemeSwitch />
					</div>
				</div>
			</div>
			{MOTION_ENABLED ? <ExperienceModes /> : null}
		</div>
	)
}
