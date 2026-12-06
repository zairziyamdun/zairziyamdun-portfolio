import type { Period } from '@/shared/lib/format-period'

/** Места работы из резюме; тексты — в `jobs.<key>` словарей. */
export const jobs = [
	{
		key: 'circleburo',
		company: 'Circleburo',
		url: 'https://circleburo.kz/en',
		period: { start: '2026-08', end: '2026-11' },
		project: 'opkit'
	},
	{
		key: 'akyl',
		company: 'AKYL',
		url: 'https://akyl.kz',
		period: { start: '2026-01', end: '2026-07' },
		project: 'akyl'
	},
	{
		key: 'gosu',
		company: 'gosu',
		url: null,
		period: { start: '2025-05', end: '2025-09' },
		project: null
	}
] as const satisfies readonly {
	key: string
	company: string
	url: string | null
	period: Period
	project: string | null
}[]
