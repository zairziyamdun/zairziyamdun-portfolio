import { describe, expect, it } from 'vitest'
import { HIDE_THRESHOLD, trackScroll } from '../scroll-direction'

const TOP = 128

describe('trackScroll', () => {
	it('у верха страницы шапка всегда видна', () => {
		const result = trackScroll({ lastY: 100, travel: 50 }, 40, TOP)
		expect(result.action).toBe('show')
		expect(result.track.travel).toBe(0)
	})

	it('прячет шапку после порога прокрутки вниз', () => {
		const step = trackScroll({ lastY: 400, travel: 0 }, 405, TOP)
		expect(step.action).toBeNull()
		const next = trackScroll(step.track, 405 + HIDE_THRESHOLD, TOP)
		expect(next.action).toBe('hide')
	})

	it('мелкое колебание назад сбрасывает путь, но не показывает шапку', () => {
		const down = trackScroll({ lastY: 400, travel: 8 }, 408, TOP)
		const jitter = trackScroll(down.track, 404, TOP)
		expect(jitter.action).toBeNull()
		expect(jitter.track.travel).toBe(-4)
	})

	it('показывает шапку после порога прокрутки вверх', () => {
		const result = trackScroll({ lastY: 600, travel: 0 }, 580, TOP)
		expect(result.action).toBe('show')
	})
})
