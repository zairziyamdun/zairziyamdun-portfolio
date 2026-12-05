export const site = {
	github: 'https://github.com/zairziyamdun',
	email: 'zairziyamdun@gmail.com',
	telegram: 'https://t.me/zair_zzz',
	telegramHandle: '@zair_zzz',
	/** Публичная версия резюме без телефона и даты рождения. Пока нет — кнопка скрыта. */
	cvUrl: null as string | null
} as const

/** Блоки главной: ключ — id якоря и ключ перевода в `nav`. */
export const sections = [
	'profile',
	'projects',
	'experience',
	'layers',
	'stack',
	'contact'
] as const

export type SectionKey = (typeof sections)[number]
