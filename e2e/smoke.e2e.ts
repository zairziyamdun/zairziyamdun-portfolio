import { expect, test } from '@playwright/test'
import { projects } from '@/entities/project/model/projects'
import { findWork, works } from '@/entities/project/model/works'
import { sections, site } from '@/shared/config/site'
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
		// Язык живёт в общем меню настроек шапки.
		await page.getByRole('button', { name: ru.shell.preferences }).click()
		await page
			.getByRole('dialog', { name: ru.shell.preferences })
			.getByRole('navigation', { name: ru.locale.label })
			.getByRole('link', { name: 'EN' })
			.click()
		await expect(page).toHaveURL(`/en/projects/${project.slug}`)
		await expect(page.locator('html')).toHaveAttribute('lang', 'en')
	})
})

test.describe('главная', () => {
	test('у каждого раздела навигации есть якорь', async ({ page }) => {
		await page.goto('/ru')
		for (const section of sections)
			await expect(page.locator(`#${section}`)).toBeAttached()
	})

	test('обложка ведёт к проектам и к письму', async ({ page }) => {
		await page.goto('/ru')
		await expect(
			page.getByRole('link', { name: ru.actions.exploreWork })
		).toHaveAttribute('href', '/ru#work')
		await expect(
			page.getByRole('link', { name: ru.actions.write }).first()
		).toHaveAttribute('href', `mailto:${site.email}`)
	})

	test('внешний сайт помечен и открывается в новой вкладке', async ({
		page
	}) => {
		const external = findWork('minbo')
		await page.goto('/ru')
		// Внешних плиток несколько: проверяем пометку внутри плитки этого сайта.
		const link = page.getByRole('link', { name: external.name, exact: false })
		const tile = page.getByRole('listitem').filter({ has: link })
		await expect(
			tile.getByText(ru.work.kindSite, { exact: true })
		).toBeVisible()
		await expect(link).toHaveAttribute('href', external.url)
		await expect(link).toHaveAttribute('target', '_blank')
	})

	test('главный проект открывает свой сайт в новой вкладке', async ({
		page
	}) => {
		const featured = findWork('znlab')
		await page.goto('/ru')
		const link = page.getByRole('link', {
			name: ru.actions.visit.replace('{name}', featured.name)
		})
		await expect(link).toHaveAttribute('href', featured.url)
		await expect(link).toHaveAttribute('target', '_blank')
	})
})

test('кейс заканчивается переходом к следующему', async ({ page }) => {
	const next = projects[1]
	await page.goto(`/ru/projects/${project.slug}`)
	await page
		.getByRole('navigation', { name: ru.case.next })
		.getByRole('link', { name: next.name })
		.click()
	await expect(page).toHaveURL(`/ru/projects/${next.slug}`)
	await expect(
		page.getByRole('heading', { level: 1, name: next.name })
	).toBeVisible()
})

test('«Проекты» в шапке и все входы «Все проекты» ведут в каталог', async ({
	page
}) => {
	await page.goto('/ru')
	await expect(
		page
			.getByRole('navigation', { name: ru.shell.mainNav })
			.getByRole('link', { name: ru.nav.work })
	).toHaveAttribute('href', '/ru/projects')
	// Выход в каталог есть и в ленте обложки, и под плитками.
	const entries = page.getByRole('link', { name: ru.work.all })
	await expect(entries).toHaveCount(2)
	for (const entry of await entries.all())
		await expect(entry).toHaveAttribute('href', '/ru/projects')
})

test('кнопка «Все проекты» открывает страницу со всеми проектами', async ({
	page
}) => {
	await page.goto('/ru')
	await page.getByRole('link', { name: ru.work.all }).last().click()
	await expect(page).toHaveURL('/ru/projects')
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
	// Проект без публичной ссылки подписан, чтобы клик не удивлял.
	// first(): пока карточка согнута сценой каталога, рядом лежат её копии-полосы.
	await expect(
		page.getByText(ru.work.kindNone, { exact: true }).first()
	).toBeVisible()
	await expect(page.getByRole('heading', { level: 2 })).toHaveCount(
		works.length
	)
})

test('обложка ведёт на GitHub, LinkedIn и резюме', async ({ page }) => {
	await page.goto('/ru')
	const links = page.getByRole('list', { name: ru.hero.links }).last()
	for (const href of [site.github, site.linkedin, site.cvUrl])
		await expect(links.locator(`a[href="${href}"]`)).toHaveAttribute(
			'target',
			'_blank'
		)
	const pdf = await page.request.get(site.cvUrl)
	expect(pdf.status()).toBe(200)
	expect(pdf.headers()['content-type']).toContain('application/pdf')
})
