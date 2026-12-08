import { describe, expect, it } from 'vitest'
import { showcase } from '../showcase'
import { findWork } from '../works'

const onHome = [...showcase.hero, showcase.featured, ...showcase.grid]

describe('showcase', () => {
	it('показывает каждый проект на главной не больше одного раза', () => {
		expect(new Set(onHome).size).toBe(onHome.length)
	})

	it('ставит кейсы в ленте обложки перед внешними сайтами', () => {
		const isCase = showcase.hero.map(slug => Boolean(findWork(slug).caseSlug))
		expect(isCase).toEqual([...isCase].sort((a, b) => Number(b) - Number(a)))
	})

	it('ссылается только на проекты с кейсом или сайтом', () => {
		for (const slug of onHome) {
			const work = findWork(slug)
			expect(Boolean(work.caseSlug || work.url)).toBe(true)
		}
	})
})
