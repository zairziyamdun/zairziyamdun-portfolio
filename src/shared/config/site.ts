export const site = {
	github: 'https://github.com/zairziyamdun',
	email: 'zairziyamdun@gmail.com',
	telegram: 'https://t.me/zair_zzz',
	telegramHandle: '@zair_zzz',
	linkedin: 'https://www.linkedin.com/in/zairziyamdun',
	/** Публичная версия резюме без телефона и даты рождения. Пока нет — кнопка скрыта. */
	cvUrl: null as string | null
} as const

/** Разделы главной в порядке страницы: ключ — id якоря и ключ перевода в `nav`. */
export const sections = [
	'work',
	'capabilities',
	'experience',
	'about',
	'contact'
] as const

export type SectionKey = (typeof sections)[number]
