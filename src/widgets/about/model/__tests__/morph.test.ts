import { describe, expect, it } from 'vitest'
import { cellRect, MODULES, moduleRect, SPLIT, WINDOW, wiring } from '../morph'

describe('Engineering Morph', () => {
	it('модули без зазоров складываются ровно в окно', () => {
		const count = SPLIT.cols * SPLIT.rows
		expect(MODULES).toHaveLength(count)
		const area = MODULES.reduce(
			(sum, { from }) => sum + from.width * from.height,
			0
		)
		expect(area).toBe(WINDOW.width * WINDOW.height)
		expect(moduleRect(count - 1)).toEqual({
			x: WINDOW.x + WINDOW.width / 2,
			y: WINDOW.y + (WINDOW.height * 2) / 3,
			width: WINDOW.width / 2,
			height: WINDOW.height / 3
		})
	})

	it('ячейка назначения лежит внутри линий сетки фасада', () => {
		expect(cellRect(4, 1)).toEqual({ x: 238, y: 156, width: 84, height: 78 })
	})

	it('каждый модуль встаёт в свою ячейку', () => {
		const targets = new Set(MODULES.map(({ to }) => `${to.x}:${to.y}`))
		expect(targets.size).toBe(MODULES.length)
	})

	it('разводка идёт только по горизонталям и вертикалям', () => {
		const path = wiring(MODULES)
		expect(path).toMatch(/^M\d+ \d+( [HV]\d+)+$/)
	})
})
