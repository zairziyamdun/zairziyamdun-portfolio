import { describe, expect, it } from 'vitest'
import { formatPeriod } from '../format-period'

describe('formatPeriod', () => {
	it('записывает период в формате MM.YYYY', () => {
		expect(formatPeriod({ start: '2026-08', end: '2026-11' }, 'сейчас')).toBe(
			'08.2026 — 11.2026'
		)
	})

	it('подставляет текущий момент, если конца нет', () => {
		expect(formatPeriod({ start: '2026-01', end: null }, 'сейчас')).toBe(
			'01.2026 — сейчас'
		)
	})

	it('отклоняет неверный месяц', () => {
		expect(() =>
			formatPeriod({ start: '2026-13', end: null }, 'сейчас')
		).toThrow()
	})
})
