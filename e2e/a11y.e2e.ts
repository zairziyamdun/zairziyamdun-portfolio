import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { projects } from '@/entities/project/model/projects'
import { THEME_STORAGE_KEY } from '@/features/theme-switch/model/constants'

const pages = ['/ru', `/ru/projects/${projects[0].slug}`]
const themes = ['light', 'dark'] as const

/** Теги axe, соответствующие цели проекта — WCAG 2.2 AA. */
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

for (const theme of themes) {
	test.describe(`доступность, тема ${theme}`, () => {
		test.beforeEach(async ({ page }) => {
			await page.addInitScript(
				([key, value]) => localStorage.setItem(key, value),
				[THEME_STORAGE_KEY, theme] as const
			)
		})

		for (const path of pages) {
			test(path, async ({ page }) => {
				await page.goto(path)
				await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
				const { violations } = await new AxeBuilder({ page })
					.withTags(WCAG_TAGS)
					.analyze()
				const summary = violations.map(
					({ id, impact, nodes }) =>
						`${id} (${impact}): ${nodes.map(node => node.target.join(' ')).join(', ')}`
				)
				expect(summary).toEqual([])
			})
		}
	})
}
