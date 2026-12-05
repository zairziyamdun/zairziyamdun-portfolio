import { describe, expect, it } from 'vitest'
import { isUnknownCasePath } from '../case-path'
import { projects } from '../projects'

const known = projects[0].slug

describe('isUnknownCasePath', () => {
	it('находит неизвестный кейс в любой локали', () => {
		expect(isUnknownCasePath('/ru/projects/no-such-case')).toBe(true)
		expect(isUnknownCasePath('/kz/projects/no-such-case/')).toBe(true)
		expect(isUnknownCasePath('/en/projects/%E0%A4%A')).toBe(true)
	})

	it('пропускает существующий кейс', () => {
		expect(isUnknownCasePath(`/en/projects/${known}`)).toBe(false)
	})

	it('не трогает другие пути', () => {
		expect(isUnknownCasePath('/ru')).toBe(false)
		expect(isUnknownCasePath('/ru/no-such-page')).toBe(false)
		expect(isUnknownCasePath('/ru/projects')).toBe(false)
		expect(isUnknownCasePath(`/ru/projects/${known}/extra`)).toBe(false)
	})
})
