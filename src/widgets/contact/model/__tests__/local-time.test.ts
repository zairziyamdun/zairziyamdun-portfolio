import { describe, expect, it } from 'vitest'
import { almatyTime } from '../local-time'

describe('almatyTime', () => {
	it('сдвигает UTC на +5 часов', () => {
		expect(almatyTime(new Date('2026-12-10T10:07:00Z'))).toBe('15:07')
	})

	it('переходит через полночь', () => {
		expect(almatyTime(new Date('2026-12-10T21:30:00Z'))).toBe('02:30')
		expect(almatyTime(new Date('2026-12-10T19:00:00Z'))).toBe('00:00')
	})
})
