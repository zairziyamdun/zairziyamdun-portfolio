import type { ProjectSlug } from '@/entities/project/model/projects'

/**
 * Что решаю: польза — в словаре, технологии и доказательство — здесь.
 * Доказательство — кейс (ссылка на страницу) или `site` — работа без кейса: сайт студии и Minbo.
 */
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
		tech: ['React Three Fiber', 'GSAP'],
		proof: ['site']
	}
] as const satisfies readonly {
	key: string
	tech: readonly string[]
	proof: readonly (ProjectSlug | 'site')[]
}[]
