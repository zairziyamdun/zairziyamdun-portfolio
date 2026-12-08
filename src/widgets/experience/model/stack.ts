/** Стек по слоям продукта — из раздела «Навыки» резюме; подписи групп в `experience.stack`. */
export const stack = [
	{
		key: 'interface',
		items: [
			'React',
			'Next.js',
			'TypeScript',
			'Tailwind CSS',
			'Zustand',
			'TanStack Query',
			'TipTap',
			'GSAP',
			'Three.js / R3F'
		]
	},
	{
		key: 'server',
		items: ['NestJS', 'Express', 'Node.js', 'REST', 'Socket.IO', 'OpenAPI']
	},
	{
		key: 'data',
		items: [
			'PostgreSQL',
			'Prisma',
			'Supabase',
			'Redis',
			'MongoDB',
			'MinIO / S3'
		]
	},
	{
		key: 'tools',
		items: [
			'Docker',
			'Git',
			'GitHub Actions',
			'GitLab CI',
			'Caddy',
			'Vitest',
			'Jest',
			'Playwright',
			'Storybook'
		]
	}
] as const

/** Основной стек — тот же, что на обложке: им сделана большая часть работы. */
export const CORE: ReadonlySet<string> = new Set([
	'React',
	'Next.js',
	'TypeScript',
	'NestJS',
	'PostgreSQL',
	'Redis'
])
