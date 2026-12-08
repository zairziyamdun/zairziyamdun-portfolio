import { describe, expect, it } from 'vitest'
import { decodeFrame, isKept, noiseFor, revealOrder } from '../cipher'

// Детерминированный «случай»: тесты не зависят от Math.random.
const fixed = (value: number) => () => value

describe('шифрация текста', () => {
	it('пробелы и пунктуация не шумят', () => {
		expect(isKept(' ')).toBe(true)
		expect(isKept('—')).toBe(true)
		expect(isKept('Ж')).toBe(false)
	})

	it('шум сохраняет регистр символа', () => {
		expect(noiseFor('a', fixed(0))).toBe(noiseFor('a', fixed(0)).toLowerCase())
		expect(noiseFor('A', fixed(0))).toBe(noiseFor('A', fixed(0)).toUpperCase())
	})

	it('в начале — шум той же длины, с теми же пробелами', () => {
		const target = 'Заир Зиямдун'
		const frame = decodeFrame(target, 0, revealOrder(12, fixed(0.5)), fixed(0))
		expect([...frame]).toHaveLength([...target].length)
		expect(frame[4]).toBe(' ')
		expect(frame).not.toBe(target)
	})

	it('к концу текст раскрыт полностью', () => {
		const target = 'Hello, world'
		const order = revealOrder(target.length, fixed(0.99))
		expect(decodeFrame(target, 1, order, fixed(0))).toBe(target)
	})

	it('раскрытие идёт слева направо', () => {
		const order = revealOrder(10, fixed(0))
		expect(order[0]).toBeLessThan(order[9] ?? 0)
	})
})
