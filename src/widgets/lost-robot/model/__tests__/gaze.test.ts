import { describe, expect, it } from 'vitest'
import { GAZE_LIMIT, gazeOffset } from '../gaze'

const box = { left: 400, top: 200, width: 200, height: 200 }
const viewport = { width: 1000, height: 800 }

describe('gazeOffset', () => {
	it('смотрит прямо, когда указатель в центре робота', () => {
		expect(gazeOffset({ x: 500, y: 300 }, box, viewport)).toEqual({
			x: 0,
			y: 0
		})
	})

	it('смещается в сторону указателя пропорционально расстоянию', () => {
		const { x, y } = gazeOffset({ x: 750, y: 100 }, box, viewport)
		expect(x).toBe(GAZE_LIMIT.x / 2)
		expect(y).toBe(-GAZE_LIMIT.y / 2)
	})

	it('не выходит за пределы экрана робота', () => {
		expect(gazeOffset({ x: -5000, y: 9000 }, box, viewport)).toEqual({
			x: -GAZE_LIMIT.x,
			y: GAZE_LIMIT.y
		})
	})

	it('не делит на ноль при нулевом окне', () => {
		const result = gazeOffset(
			{ x: 10, y: 10 },
			{ left: 0, top: 0, width: 0, height: 0 },
			{ width: 0, height: 0 }
		)
		expect(Number.isFinite(result.x)).toBe(true)
		expect(Number.isFinite(result.y)).toBe(true)
	})
})
