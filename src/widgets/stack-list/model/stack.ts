/** Стек из резюме, сгруппированный по областям; без шкал владения. */
export const stackGroups = [
	{
		key: 'frontend',
		items: [
			'TypeScript',
			'JavaScript',
			'React 19',
			'Next.js',
			'TanStack Query',
			'TanStack Router',
			'Zustand',
			'Tailwind CSS',
			'GSAP',
			'Framer Motion',
			'Storybook',
			'Vite'
		]
	},
	{
		key: 'backend',
		items: [
			'Node.js',
			'NestJS',
			'Express',
			'REST API',
			'OpenAPI',
			'WebSocket',
			'JWT',
			'Zod',
			'Prisma'
		]
	},
	{
		key: 'data',
		items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Supabase']
	},
	{
		key: 'quality',
		items: [
			'Jest',
			'Vitest',
			'Supertest',
			'Biome',
			'Docker',
			'Docker Compose',
			'Git',
			'GitLab CI',
			'GitHub'
		]
	}
] as const
