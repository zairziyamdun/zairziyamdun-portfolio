import { describe, expect, it } from 'vitest'
import { offLeft, offRight, scaleTravel } from '../geometry'

describe('траектории из-за края экрана', () => {
	it('за правый край: от левой грани до ширины экрана', () => {
		expect(offRight({ left: 600, right: 1200 }, 0, 1440)).toBe(840)
	})

	it('уже поставленный сдвиг не меняет траекторию', () => {
		expect(offRight({ left: 1000, right: 1600 }, 400, 1440)).toBe(840)
		expect(offLeft({ left: -900, right: -300 }, -1000)).toBe(-700)
	})

	it('за левый край: на всю правую грань влево', () => {
		expect(offLeft({ left: 40, right: 700 }, 0)).toBe(-700)
	})

	it('на узком экране путь укорачивается', () => {
		expect(scaleTravel(840, 0.5)).toBe(420)
	})
})
