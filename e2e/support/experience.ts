import type { Page } from '@playwright/test'
import { EXPERIENCE_STORAGE_KEY } from '@/features/experience-settings/model/constants'
import { PRESETS } from '@/features/experience-settings/model/experience'

/** Без робота: программный WebGL в CI забирает процессор у соседних тестов. */
export async function useEssential(page: Page) {
	const value = JSON.stringify({
		state: { mode: 'essential', flags: PRESETS.essential, configured: true },
		version: 1
	})
	await page.addInitScript(
		([key, stored]) => localStorage.setItem(key, stored),
		[EXPERIENCE_STORAGE_KEY, value] as const
	)
}
