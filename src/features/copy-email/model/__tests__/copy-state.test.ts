import { describe, expect, it } from 'vitest'
import { copyLabelKey } from '../copy-state'

describe('copyLabelKey', () => {
	it('даёт подпись для каждого состояния', () => {
		expect(copyLabelKey('idle')).toBe('copy')
		expect(copyLabelKey('copied')).toBe('copied')
		expect(copyLabelKey('failed')).toBe('copyFailed')
	})
})
