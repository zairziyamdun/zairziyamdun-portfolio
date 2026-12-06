import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { EXPERIENCE_STORAGE_KEY } from './constants'

/**
 * Анимация на сайте временно выключена целиком (DECISIONS D-22): движение
 * будет возвращаться заново. Пока флаг false, у всех посетителей Essential,
 * а выбор режима в меню скрыт.
 */
export const MOTION_ENABLED = false

export const MODES = ['essential', 'balanced', 'immersive', 'custom'] as const
export type Mode = (typeof MODES)[number]

export const FLAGS = ['motion', 'transitions', 'webgl', 'cursor'] as const
export type Flag = (typeof FLAGS)[number]
export type Flags = Record<Flag, boolean>

/**
 * Что показываем в панели. Immersive и флаги появятся, когда их функции будут
 * реализованы: настройка без эффекта — пустое обещание.
 */
export const VISIBLE_MODES = [
	'essential',
	'balanced'
] as const satisfies readonly Mode[]
export const VISIBLE_FLAGS: readonly Flag[] = []

export const PRESETS: Record<Exclude<Mode, 'custom'>, Flags> = {
	essential: {
		motion: false,
		transitions: false,
		webgl: false,
		cursor: false
	},
	balanced: {
		motion: true,
		transitions: true,
		webgl: false,
		cursor: false
	},
	immersive: {
		motion: true,
		transitions: true,
		webgl: true,
		cursor: true
	}
}

interface ExperienceState {
	mode: Mode
	flags: Flags
	/** Пользователь сам выбрал режим (а не получил значение по умолчанию). */
	configured: boolean
	setMode: (mode: Mode) => void
	setFlag: (flag: Flag, value: boolean) => void
	applyDefault: (prefersReducedMotion: boolean) => void
}

export const useExperience = create<ExperienceState>()(
	persist(
		(set, get) => ({
			mode: 'balanced',
			flags: PRESETS.balanced,
			configured: false,
			setMode: mode =>
				set({
					mode,
					configured: true,
					flags: mode === 'custom' ? get().flags : PRESETS[mode]
				}),
			setFlag: (flag, value) =>
				set({
					mode: 'custom',
					configured: true,
					flags: { ...get().flags, [flag]: value }
				}),
			applyDefault: prefersReducedMotion => {
				if (get().configured) return
				const mode = prefersReducedMotion ? 'essential' : 'balanced'
				set({ mode, flags: PRESETS[mode] })
			}
		}),
		{
			name: EXPERIENCE_STORAGE_KEY,
			version: 1,
			skipHydration: true,
			partialize: ({ mode, flags, configured }) => ({
				mode,
				flags,
				configured
			})
		}
	)
)
