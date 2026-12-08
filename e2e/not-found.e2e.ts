import { expect, test } from '@playwright/test'
import { THEME_STORAGE_KEY } from '@/features/theme-switch/model/constants'
import en from '@/shared/i18n/messages/en.json'
import kk from '@/shared/i18n/messages/kk.json'
import ru from '@/shared/i18n/messages/ru.json'
import { useEssential } from './support/experience'

const locales = [
	{ prefix: '/ru', messages: ru },
	{ prefix: '/kz', messages: kk },
	{ prefix: '/en', messages: en }
] as const

for (const { prefix, messages } of locales) {
	test(`неизвестный путь ${prefix} — локализованная 404`, async ({ page }) => {
		await useEssential(page)
		const response = await page.goto(`${prefix}/no-such-page`)
		expect(response?.status()).toBe(404)
		await expect(
			page.getByRole('heading', { level: 1, name: messages.notFound.title })
		).toBeVisible()
		await expect(
			page.getByRole('link', { name: messages.notFound.home })
		).toHaveAttribute('href', prefix)
	})
}

test('неизвестный кейс — 404', async ({ page }) => {
	await useEssential(page)
	const response = await page.goto('/ru/projects/no-such-case')
	expect(response?.status()).toBe(404)
	await expect(
		page.getByRole('heading', { level: 1, name: ru.notFound.title })
	).toBeVisible()
})

test('сохранённая тёмная тема применяется и на 404', async ({ page }) => {
	await page.addInitScript(([key]) => localStorage.setItem(key, 'dark'), [
		THEME_STORAGE_KEY
	] as const)
	await page.goto('/ru/no-such-page')
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('Essential: робот спокоен, подсказки и кружения нет', async ({ page }) => {
	await useEssential(page)
	await page.goto('/ru/no-such-page')
	const robot = page.locator('[data-robot]')
	await expect(robot).toBeVisible()
	await expect(page.getByText(ru.notFound.robotHint)).toBeHidden()
	await robot.click()
	await expect(robot).not.toHaveAttribute('data-dizzy')
})

// При системном уменьшении движения и без выбора режима — Essential: робот стоит.
test('reduced motion по умолчанию: робот спокоен', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/ru/no-such-page')
	await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
	await expect(page.locator('html')).toHaveAttribute('data-transitions', 'off')
	const robot = page.locator('[data-robot]')
	await expect(page.getByText(ru.notFound.robotHint)).toBeHidden()
	await robot.click()
	await expect(robot).not.toHaveAttribute('data-dizzy')
})
