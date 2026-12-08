import { describe, expect, it } from 'vitest'
import { BLINDS, blindDelays } from '../theme-transition'

describe('волна ставней при смене темы', () => {
	it('колонна под переключателем закрывается первой', () => {
		const delays = blindDelays(1400, 1440)
		expect(delays).toHaveLength(BLINDS)
		expect(delays[BLINDS - 1]).toBe(0)
		expect(delays[0]).toBeGreaterThan(delays[BLINDS - 2] ?? 0)
	})

	it('из середины волна расходится в обе стороны поровну', () => {
		const delays = blindDelays(400, 800)
		expect(delays[3]).toBe(delays[5])
		expect(delays[4]).toBe(0)
	})
})
