import type { SchematicKind } from '@/shared/ui/schematic'
import type { ProjectSlug } from './projects'

/**
 * Все коммерческие продукты из резюме, включая те, у которых ещё нет кейса.
 * Тексты — в `work.items.<slug>` словарей; `caseSlug` ведёт на страницу кейса,
 * `schematic` — схема модуля, пока нет скриншотов (docs/MEDIA_REQUIREMENTS.md).
 */
export const works = [
	{
		slug: 'opkit',
		name: 'Opkit',
		url: 'https://opkit.kz',
		caseSlug: 'opkit',
		schematic: 'calendar'
	},
	{
		slug: 'akyl',
		name: 'AKYL',
		url: 'https://akyl.kz',
		caseSlug: 'akyl',
		schematic: 'dashboard'
	},
	{
		slug: 'uopkit',
		name: 'Uopkit',
		url: 'https://uopkit.kz',
		caseSlug: null,
		schematic: null
	},
	{
		slug: 'minbo',
		name: 'Minbo',
		url: 'https://minbo.kz',
		caseSlug: null,
		schematic: 'catalog'
	},
	{
		slug: 'circleburo',
		name: 'Circleburo',
		url: 'https://circleburo.kz/en',
		caseSlug: null,
		schematic: null
	}
] as const satisfies readonly {
	slug: string
	name: string
	url: string
	caseSlug: ProjectSlug | null
	schematic: SchematicKind | null
}[]

export type Work = (typeof works)[number]
export type WorkSlug = Work['slug']

export function findWork(slug: WorkSlug) {
	return works.find(work => work.slug === slug) as Work
}
