/** Слои приложения: технологии и решение-доказательство из коммерческого опыта. */
export const layers = [
	{
		key: 'interface',
		stack: ['React 19', 'Next.js', 'TypeScript', 'TanStack Query', 'Zustand'],
		caseSlug: 'opkit'
	},
	{
		key: 'application',
		stack: ['NestJS', 'Express', 'REST · OpenAPI', 'WebSocket'],
		caseSlug: 'opkit'
	},
	{
		key: 'services',
		stack: ['JWT · 2FA', 'ABAC · RBAC', 'Supabase Auth', 'Telegram Bot API'],
		caseSlug: 'opkit'
	},
	{
		key: 'data',
		stack: ['PostgreSQL', 'Prisma', 'Redis', 'Supabase Storage'],
		caseSlug: 'opkit'
	}
] as const
