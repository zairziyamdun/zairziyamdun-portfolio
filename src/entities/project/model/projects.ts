import type { Period } from '@/shared/lib/format-period'

/** Кейсы — только из реального опыта; тексты в `projects.<slug>` словарей. */
export const projects = [
	{
		slug: 'opkit',
		name: 'Opkit',
		url: 'https://opkit.kz',
		period: { start: '2026-08', end: '2026-11' },
		stack: [
			'React 19',
			'TypeScript',
			'TanStack Query',
			'TanStack Router',
			'Zustand',
			'Tailwind CSS',
			'NestJS',
			'Prisma',
			'PostgreSQL',
			'Redis',
			'WebSocket',
			'OpenAPI'
		]
	},
	{
		slug: 'akyl',
		name: 'AKYL',
		url: 'https://akyl.kz',
		period: { start: '2026-01', end: '2026-08' },
		stack: [
			'Next.js 16',
			'React 19',
			'TypeScript',
			'Tailwind CSS 4',
			'Framer Motion',
			'Recharts',
			'Node.js',
			'Express',
			'Supabase',
			'PostgreSQL',
			'Zod',
			'Vitest'
		]
	}
] as const satisfies readonly {
	slug: string
	name: string
	url: string
	period: Period
	stack: readonly string[]
}[]

export type Project = (typeof projects)[number]
export type ProjectSlug = Project['slug']

export function findProject(slug: string) {
	return projects.find(project => project.slug === slug)
}
