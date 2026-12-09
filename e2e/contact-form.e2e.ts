import { expect, test } from '@playwright/test'
import { MIN_FILL_MS } from '@/features/contact-form/model/contact-message'
import { site } from '@/shared/config/site'
import ru from '@/shared/i18n/messages/ru.json'
import { useEssential } from './support/experience'

const t = ru.contactForm

test.describe('форма связи', () => {
	test.beforeEach(async ({ page }) => {
		await useEssential(page)
		await page.clock.install()
		await page.goto('/ru#contact')
	})

	test('показывает ошибки у пустых полей', async ({ page }) => {
		const form = page.getByRole('form', { name: t.title })
		await form.getByRole('button', { name: t.submit }).click()
		await expect(form.getByText(t.errors.required)).toHaveCount(3)
		await expect(form.getByLabel(t.name)).toHaveAttribute(
			'aria-invalid',
			'true'
		)
	})

	test('при сбое отправки сохраняет текст и предлагает почту', async ({
		page
	}) => {
		const form = page.getByRole('form', { name: t.title })
		await form.getByLabel(t.name).fill('E2E')
		await form.getByLabel(t.reply).fill('e2e@example.com')
		// Человек тратит на форму хотя бы несколько секунд — иначе это бот.
		await page.clock.fastForward(MIN_FILL_MS)
		await form.getByLabel(t.message).fill('Проверка формы из e2e-теста')
		await form.getByRole('button', { name: t.submit }).click()
		// Сервер e2e запущен с недействительным токеном: Telegram отвечает ошибкой; запас — на таймаут запроса.
		await expect(form.getByRole('link', { name: site.email })).toHaveAttribute(
			'href',
			`mailto:${site.email}`,
			{ timeout: 15_000 }
		)
		await expect(form.getByLabel(t.message)).toHaveValue(
			'Проверка формы из e2e-теста'
		)
	})
})
