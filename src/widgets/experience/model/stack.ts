/** Стек по слоям продукта — то, с чем работал в коммерческих проектах; подписи групп в `experience.stack`. */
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
			'GSAP',
			'Framer Motion'
		]
	},
	{
		key: 'server',
		items: ['NestJS', 'Express', 'Node.js', 'REST', 'WebSocket', 'OpenAPI']
	},
	{
		key: 'data',
		items: ['PostgreSQL', 'Prisma', 'Supabase', 'Redis']
	},
	{
		key: 'tools',
		items: ['Docker', 'Git', 'Vitest', 'Three.js', 'Blender']
	}
] as const
