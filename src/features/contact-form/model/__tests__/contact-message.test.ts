import { describe, expect, it } from 'vitest'
import {
	FIELDS,
	formatTelegramMessage,
	isLikelySpam,
	LIMITS,
	MIN_FILL_MS,
	validateContact
} from '../contact-message'

function form(fields: Record<string, string>) {
	const data = new FormData()
	for (const [key, value] of Object.entries(fields)) data.set(key, value)
	return data
}

const valid = {
	[FIELDS.name]: '  Айгерим ',
	[FIELDS.reply]: '@aigerim',
	[FIELDS.message]: 'Нужен сайт для студии, обсудим?'
}

describe('validateContact', () => {
	it('обрезает пробелы и пропускает корректные поля', () => {
		expect(validateContact(form(valid))).toEqual({
			ok: true,
			value: {
				name: 'Айгерим',
				reply: '@aigerim',
				message: 'Нужен сайт для студии, обсудим?'
			}
		})
	})

	it('помечает пустые поля, в том числе из одних пробелов', () => {
		expect(validateContact(form({ [FIELDS.name]: '   ' }))).toMatchObject({
			ok: false,
			errors: { name: 'required', reply: 'required', message: 'required' }
		})
	})

	it('проверяет нижнюю и верхнюю границу длины', () => {
		const result = validateContact(
			form({
				...valid,
				[FIELDS.reply]: 'ab',
				[FIELDS.message]: 'x'.repeat(LIMITS.message.max + 1)
			})
		)
		expect(result).toMatchObject({
			ok: false,
			errors: { reply: 'tooShort', message: 'tooLong' },
			value: { name: 'Айгерим', reply: 'ab' }
		})
	})
})

describe('isLikelySpam', () => {
	it('ловит заполненную ловушку', () => {
		expect(isLikelySpam(form({ [FIELDS.honeypot]: 'x' }))).toBe(true)
	})

	it('ловит слишком быстрое заполнение', () => {
		const fillMs = String(MIN_FILL_MS - 1)
		expect(isLikelySpam(form({ [FIELDS.fillMs]: fillMs }))).toBe(true)
		expect(isLikelySpam(form({ [FIELDS.fillMs]: '0' }))).toBe(true)
	})

	it('пропускает человека и отправку без JS', () => {
		const fillMs = String(MIN_FILL_MS)
		expect(isLikelySpam(form({ [FIELDS.fillMs]: fillMs }))).toBe(false)
		expect(isLikelySpam(form({}))).toBe(false)
	})
})

describe('formatTelegramMessage', () => {
	it('собирает уведомление с языком, именем, контактом и текстом', () => {
		expect(
			formatTelegramMessage(
				{ name: 'Айгерим', reply: '@aigerim', message: 'Привет' },
				'kk'
			)
		).toBe('Заявка с сайта (kk)\n\nИмя: Айгерим\nОтветить: @aigerim\n\nПривет')
	})
})
