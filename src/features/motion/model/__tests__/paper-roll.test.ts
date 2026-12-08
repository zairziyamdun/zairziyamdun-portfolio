import { describe, expect, it } from 'vitest'
import { bendLine, rollOpacity, rollPoint, stripBounds } from '../paper-roll'

describe('rollPoint', () => {
	it('оставляет лист выше линии плоским', () => {
		expect(rollPoint(-40, 100)).toEqual({ y: -40, z: 0, angle: 0 })
	})

	it('на четверти окружности уводит лист на глубину радиуса', () => {
		const point = rollPoint((Math.PI / 2) * 100, 100)
		expect(point.y).toBeCloseTo(100)
		expect(point.z).toBeCloseTo(-100)
		expect(point.angle).toBeCloseTo(Math.PI / 2)
	})
})

describe('rollOpacity', () => {
	it('держит полосу видимой у линии и гасит за валиком', () => {
		expect(rollOpacity(0)).toBe(1)
		expect(rollOpacity(Math.PI)).toBe(0)
	})
})

describe('bendLine', () => {
	const base = { viewport: 1000, share: 0.8, scrollY: 0, maxScroll: 2000 }

	it('стоит на доле высоты экрана', () => {
		expect(bendLine({ ...base, bottom: 900 })).toBe(800)
	})

	it('опускается для карточки, которой не хватает прокрутки', () => {
		// При полной прокрутке низ карточки окажется на 950 px — линия ниже него.
		expect(bendLine({ ...base, bottom: 2950 })).toBe(951)
	})
})

describe('stripBounds', () => {
	it('режет карточку на равные полосы без зазоров', () => {
		const strips = stripBounds(100, 30, 24)
		expect(strips).toHaveLength(4)
		expect(strips[3].top + strips[3].height).toBe(100)
	})

	it('ограничивает число полос', () => {
		expect(stripBounds(10_000, 30, 24)).toHaveLength(24)
	})
})
