import type { WorkSlug } from '@/entities/project/model/works'

/** Что умею: польза — в словаре, технологии и проект-доказательство — здесь. */
export const capabilities = [
	{
		key: 'business',
		tech: ['React', 'NestJS', 'PostgreSQL'],
		proof: ['opkit']
	},
	{
		key: 'platforms',
		tech: ['Next.js', 'Express', 'Supabase'],
		proof: ['akyl']
	},
	{
		key: 'access',
		tech: ['2FA', 'ABAC', 'RBAC', 'JWT'],
		proof: ['opkit', 'akyl']
	},
	{
		key: 'realtime',
		tech: ['WebSocket', 'NestJS Gateway'],
		proof: ['opkit']
	},
	{
		key: 'integrations',
		tech: ['Telegram Bot API', 'SMTP', 'REST'],
		proof: ['akyl', 'opkit']
	},
	{
		key: 'motion',
		tech: ['GSAP', 'Framer Motion', 'Three.js'],
		proof: ['circleburo']
	}
] as const satisfies readonly {
	key: string
	tech: readonly string[]
	proof: readonly WorkSlug[]
}[]
