import type { SchematicKind } from '@/shared/ui/schematic'
import type { ProjectSlug } from './projects'

/**
 * Все продукты из резюме и собственные проекты, включая те, у которых ещё нет кейса.
 * Тексты — в `work.items.<slug>` словарей; `caseSlug` ведёт на страницу кейса,
 * `media` — скриншот 4:3 из `public/images/projects`, `schematic` — схема
 * модуля на месте скриншота, которого ещё нет (docs/MEDIA_REQUIREMENTS.md).
 */
export const works = [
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
	},
	{
		slug: 'opkit',
		name: 'Opkit',
		url: 'https://opkit.kz',
		caseSlug: 'opkit',
		schematic: 'calendar',
		media: null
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
		slug: 'uopkit',
		name: 'Uopkit',
		url: 'https://uopkit.kz',
		caseSlug: null,
		schematic: null,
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
		slug: 'circleburo',
		name: 'Circleburo',
		url: 'https://circleburo.kz/en',
		caseSlug: null,
		schematic: null,
		media: null
	}
] as const satisfies readonly {
	slug: string
	name: string
	url: string
	caseSlug: ProjectSlug | null
	schematic: SchematicKind | null
	media: string | null
}[]

export type Work = (typeof works)[number]
export type WorkSlug = Work['slug']

export function findWork(slug: WorkSlug) {
	return works.find(work => work.slug === slug) as Work
}
