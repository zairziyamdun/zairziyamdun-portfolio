import type { WorkSlug } from './works'

/**
 * Какой проект где показан на главной — единственное место, где это решается.
 * Каждый проект подробно показан один раз: лента под обложкой, главный
 * проект, плитки. Остальные — только на странице «Все проекты».
 */
export const showcase = {
	// Сначала кейсы с подробным разбором, затем живые сайты.
	hero: ['opkit', 'akyl', 'circleburo', 'uyghur'],
	featured: 'znlab',
	grid: ['cofelier', 'minbo']
} as const satisfies {
	hero: readonly WorkSlug[]
	featured: WorkSlug
	grid: readonly WorkSlug[]
}
