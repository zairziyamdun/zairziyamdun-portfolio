'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useId, useState } from 'react'
import { useExperience, VISIBLE_MODES } from '../model/experience'

/** Выбор режима анимации: вставляется в меню настроек шапки и мобильное меню. */
export function ExperienceModes() {
	const t = useTranslations('experienceSettings')
	const mode = useExperience(s => s.mode)
	const setMode = useExperience(s => s.setMode)
	const reducedMotion = useReducedMotion()
	// Панель стоит и в шапке, и в мобильном меню: общее имя слило бы их в одну группу радиокнопок.
	const name = useId()

	return (
		<fieldset>
			<legend className="label-mono text-fg-muted">{t('label')}</legend>
			<div className="mt-3 grid gap-px border border-border bg-border">
				{VISIBLE_MODES.map(value => (
					<label
						key={value}
						className="flex min-h-11 cursor-pointer items-start gap-3 bg-bg px-3 py-2.5 transition-colors duration-(--dur-fast) hover:bg-surface has-checked:bg-surface has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-accent"
					>
						<input
							type="radio"
							name={name}
							value={value}
							checked={mode === value}
							onChange={() => setMode(value)}
							className="mt-1 size-3.5 accent-(--accent)"
						/>
						<span>
							<span className="block text-[0.9375rem] font-medium">
								{t(`modes.${value}.name`)}
							</span>
							<span className="block text-[0.875rem] text-fg-muted">
								{t(`modes.${value}.description`)}
							</span>
						</span>
					</label>
				))}
			</div>
			{reducedMotion ? (
				<p className="mt-2 text-[0.875rem] text-fg-muted">
					{t('reducedMotion')}
				</p>
			) : null}
		</fieldset>
	)
}

function useReducedMotion() {
	const [reduced, setReduced] = useState(false)
	useEffect(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)')
		const update = () => setReduced(query.matches)
		update()
		query.addEventListener('change', update)
		return () => query.removeEventListener('change', update)
	}, [])
	return reduced
}
