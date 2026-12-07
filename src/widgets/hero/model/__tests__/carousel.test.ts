import { describe, expect, it } from 'vitest'
import { padIndex, slideIndex } from '../carousel'

describe('slideIndex', () => {
	it('rounds to the nearest card', () => {
		expect(slideIndex(0, 400, 4)).toBe(0)
		expect(slideIndex(190, 400, 4)).toBe(0)
		expect(slideIndex(210, 400, 4)).toBe(1)
		expect(slideIndex(800, 400, 4)).toBe(2)
	})

	it('stays within the list', () => {
		expect(slideIndex(-50, 400, 4)).toBe(0)
		expect(slideIndex(5000, 400, 4)).toBe(3)
	})

	it('falls back to the first card without layout', () => {
		expect(slideIndex(300, 0, 4)).toBe(0)
	})
})

describe('padIndex', () => {
	it('pads to two digits', () => {
		expect(padIndex(1)).toBe('01')
		expect(padIndex(12)).toBe('12')
	})
})
