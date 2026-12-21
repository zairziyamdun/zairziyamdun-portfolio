export const site = {
	github: 'https://github.com/zairziyamdun',
	email: 'zairziyamdun@gmail.com',
	telegram: 'https://t.me/zair_zzz',
	telegramHandle: '@zair_zzz',
	linkedin: 'https://www.linkedin.com/in/zairziyamdun',
	/** Публичная версия резюме: телефон в ней оставлен с согласия владельца (D-26). */
	cvUrl: '/cv/zair-ziyamdun-cv.pdf'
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

/** Разделы, у которых есть своя страница: навигация ведёт туда, а не к якорю главной. */
export const sectionPages: Partial<Record<SectionKey, '/projects'>> = {
	work: '/projects'
}
