import { expect, type Page, test } from '@playwright/test'
import { site } from '@/shared/config/site'
import en from '@/shared/i18n/messages/en.json'
import ru from '@/shared/i18n/messages/ru.json'
import { useEssential } from './support/experience'

/** Прокрутка всей страницы шагами: каждая сцена успевает отработать. */
async function scrollThrough(page: Page) {
	const height = await page.evaluate(
		() => document.documentElement.scrollHeight
	)
	for (let y = 0; y <= height; y += 400) {
		await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)
		await page.waitForTimeout(40)
	}
}

/** Элементы сцен, у которых остался инлайн-сдвиг, прозрачность или маска. */
function leftovers(page: Page) {
	return page.evaluate(() =>
		[...document.querySelectorAll<HTMLElement>('[data-m]')]
			.filter(element =>
				/transform|opacity|clip-path/.test(element.getAttribute('style') ?? '')
			)
			.map(element => element.dataset.m)
	)
}

test('Balanced по умолчанию: обложка собирается и остаётся видимой', async ({
	page
}) => {
	await page.goto('/ru')
	const html = page.locator('html')
	await expect(html).toHaveAttribute('data-motion', 'on')
	await expect(html).not.toHaveAttribute('data-motion-pending')
	await expect(
		page.getByRole('heading', { level: 1, name: ru.hero.firstName })
	).toBeVisible()
	await expect(page.getByText(ru.hero.pitch)).toBeVisible()
})

test('Balanced: после прокрутки финал виден целиком и без горизонтального скролла', async ({
	page
}) => {
	await page.goto('/ru')
	await scrollThrough(page)
	await page.waitForTimeout(1500)
	const contact = page.locator('[data-m="contact-block"]')
	await expect(contact).toHaveCSS('clip-path', 'inset(0%)')
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth
	)
	expect(overflow).toBeLessThanOrEqual(0)
})

test('прямой переход к контактам: финал сразу в конечном состоянии', async ({
	page
}) => {
	await page.goto('/ru#contact')
	await page.waitForTimeout(1500)
	await expect(page.locator('[data-m="contact-block"]')).toHaveCSS(
		'clip-path',
		'inset(0%)'
	)
	await expect(page.getByRole('link', { name: site.email })).toBeVisible()
})

test('Essential: сцен нет, следов анимации в разметке нет', async ({
	page
}) => {
	await useEssential(page)
	await page.goto('/ru')
	await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
	await scrollThrough(page)
	expect(await leftovers(page)).toEqual([])
})

test('смена языка оставляет на той же секции и дешифрует текст', async ({
	page
}) => {
	await page.goto('/ru')
	await page.evaluate(() => {
		const section = document.querySelector<HTMLElement>('#experience')
		window.scrollTo({
			top: (section?.offsetTop ?? 0) + 300,
			behavior: 'instant'
		})
	})
	await page.waitForTimeout(500)
	const top = () =>
		page.evaluate(() =>
			Math.round(
				[...document.querySelectorAll('#experience')]
					.find(section => section.checkVisibility())
					?.getBoundingClientRect().top ?? 0
			)
		)
	const before = await top()
	await page.evaluate(() =>
		document.querySelector<HTMLElement>('a[hreflang="en"]')?.click()
	)
	await page.waitForURL('**/en')
	await expect(
		page.getByRole('heading', { level: 2, name: en.experience.stack.title })
	).toBeVisible()
	expect(Math.abs((await top()) - before)).toBeLessThanOrEqual(2)
	// После дешифровки текст нового языка на месте целиком.
	await page.waitForTimeout(800)
	// Прошлая локаль остаётся в DOM скрытой (Activity) — проверяем видимый заголовок.
	const title = en.experience.title
		.replace(/<\/?\w+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
	await expect(page.locator('#experience-title:visible')).toHaveText(title)
})

test('Balanced: карточки каталога после прокрутки распрямлены', async ({
	page
}) => {
	await page.goto('/ru/projects')
	// Середина пути: часть карточек согнута у нижнего края — ширина страницы не должна расти.
	await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
	await page.waitForTimeout(300)
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth
	)
	expect(overflow).toBeLessThanOrEqual(0)
	await scrollThrough(page)
	await page.waitForTimeout(800)
	// Согнутая копия видна, только пока карточка у нижнего края; в конце страницы все карточки — настоящие.
	const sheets = page.locator('[data-m="catalog-sheet"]')
	await expect(sheets.first()).toBeVisible()
	for (const sheet of await sheets.all())
		await expect(sheet).toHaveCSS('opacity', '1')
})
