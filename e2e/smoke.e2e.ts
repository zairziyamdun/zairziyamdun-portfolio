import { expect, test } from '@playwright/test'
import { projects } from '@/entities/project/model/projects'
import en from '@/shared/i18n/messages/en.json'
import kk from '@/shared/i18n/messages/kk.json'
import ru from '@/shared/i18n/messages/ru.json'

const locales = [
	{ locale: 'ru', prefix: '/ru', messages: ru },
	{ locale: 'kk', prefix: '/kz', messages: kk },
	{ locale: 'en', prefix: '/en', messages: en }
] as const

const project = projects[0]

test.describe('корень сайта', () => {
	for (const { locale, prefix } of locales) {
		test(`редирект / → ${prefix} по Accept-Language ${locale}`, async ({
			browser
		}) => {
			const context = await browser.newContext({ locale })
			const page = await context.newPage()
			await page.goto('/')
			await expect(page).toHaveURL(prefix)
			await context.close()
		})
	}
})

test.describe('локали', () => {
	for (const { locale, prefix, messages } of locales) {
		test(`главная ${prefix}`, async ({ page }) => {
			const response = await page.goto(prefix)
			expect(response?.status()).toBe(200)
			await expect(page.locator('html')).toHaveAttribute('lang', locale)
			await expect(page).toHaveTitle(messages.meta.title)
			await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
		})

		test(`прямая ссылка на кейс ${prefix}`, async ({ page }) => {
			const response = await page.goto(`${prefix}/projects/${project.slug}`)
			expect(response?.status()).toBe(200)
			await expect(page.locator('html')).toHaveAttribute('lang', locale)
			await expect(
				page.getByRole('heading', { level: 1, name: project.name })
			).toBeVisible()
		})
	}

	test('переключатель языка сохраняет страницу', async ({ page }) => {
		await page.goto(`/ru/projects/${project.slug}`)
		await page
			.getByRole('navigation', { name: ru.locale.label })
			.getByRole('link', { name: 'EN' })
			.filter({ visible: true })
			.first()
			.click()
		await expect(page).toHaveURL(`/en/projects/${project.slug}`)
		await expect(page.locator('html')).toHaveAttribute('lang', 'en')
	})
})
