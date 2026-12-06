'use client'

import { useTranslations } from 'next-intl'
import { useId } from 'react'
import { MoonIcon, SunIcon, SystemIcon } from '@/shared/ui/icons'
import { THEMES, useTheme } from '../model/theme'
import { switchTheme } from '../model/theme-transition'

const ICONS = { light: SunIcon, dark: MoonIcon, system: SystemIcon } as const

export function ThemeSwitch() {
	const t = useTranslations('theme')
	const current = useTheme()
	// Переключатель стоит и в topbar, и в мобильном меню: у групп разные name.
	const name = useId()

	return (
		<fieldset className="flex h-8 items-center rounded-md pointer-coarse:h-11 border border-border p-0.5">
			<legend className="sr-only">{t('label')}</legend>
			{THEMES.map(theme => {
				const Icon = ICONS[theme]
				return (
					<label
						key={theme}
						title={t(theme)}
						className="grid h-full w-7 cursor-pointer pointer-coarse:w-11 place-items-center rounded-sm text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg has-checked:bg-surface has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-accent"
					>
						<input
							type="radio"
							name={name}
							value={theme}
							checked={current === theme}
							onChange={event =>
								switchTheme(
									theme,
									event.currentTarget.parentElement ?? event.currentTarget
								)
							}
							className="sr-only"
						/>
						<Icon />
						<span className="sr-only">{t(theme)}</span>
					</label>
				)
			})}
		</fieldset>
	)
}
