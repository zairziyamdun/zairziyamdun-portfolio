import type { SchematicKind } from '@/shared/ui/schematic'
import type { ProjectSlug } from './projects'

/**
 * Все проекты из резюме в порядке страницы «Все проекты»: сначала работа в
 * компаниях, потом собственные. Тексты — в `work.items.<slug>` словарей;
 * `caseSlug` ведёт на страницу кейса, `url: null` — у проекта нет публичной
 * ссылки, `media` — скриншот 4:3 из `public/images/projects`, `schematic` —
 * схема модуля на месте скриншота, которого ещё нет (docs/MEDIA_REQUIREMENTS.md).
 */
export const works = [
	{
		slug: 'opkit',
		name: 'Opkit',
		url: 'https://opkit.kz',
		caseSlug: 'opkit',
		schematic: 'calendar',
		media: null
	},
	{
		slug: 'circleburo',
		name: 'Circleburo',
		url: 'https://circleburo.kz/en',
		caseSlug: null,
		schematic: 'dashboard',
		media: null
	},
	{
		slug: 'minbo',
		name: 'Minbo',
		url: 'https://minbo.kz',
		caseSlug: null,
		schematic: 'catalog',
		media: '/images/projects/minbo-home.webp'
	},
	{
		slug: 'akyl',
		name: 'AKYL',
		url: 'https://akyl.kz',
		caseSlug: 'akyl',
		schematic: 'dashboard',
		media: '/images/projects/akyl-cover.webp'
	},
	{
		slug: 'mondiva',
		name: 'Mondiva',
		url: null,
		caseSlug: null,
		schematic: 'catalog',
		media: null
	},
	{
		slug: 'uyghur',
		name: 'Uyghur Encyclopedia',
		url: 'https://abdulasamsakov.kz',
		caseSlug: null,
		schematic: null,
		media: '/images/projects/uyghur-cover.webp'
	},
	{
		slug: 'znlab',
		name: 'ZNLab',
		url: 'https://130-61-17-100.sslip.io/ru',
		caseSlug: null,
		schematic: null,
		media: '/images/projects/znlab-cover.webp'
	},
	{
		slug: 'cofelier',
		name: 'Cofelier',
		url: 'https://cofelier.vercel.app',
		caseSlug: null,
		schematic: null,
		media: '/images/projects/cofelier-cover.webp'
	}
] as const satisfies readonly {
	slug: string
	name: string
	url: string | null
	caseSlug: ProjectSlug | null
	schematic: SchematicKind | null
	media: string | null
}[]

export type Work = (typeof works)[number]
export type WorkSlug = Work['slug']

/** Проект по slug; тип сужается до конкретной записи, поэтому у сайтов `url` — строка. */
export function findWork<S extends WorkSlug>(slug: S) {
	return works.find(work => work.slug === slug) as Extract<Work, { slug: S }>
}
