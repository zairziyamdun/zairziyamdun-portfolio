import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { maskLineTags } from '../mask-lines'

/** Текст без тегов — так страницу видят сниппеты и парсеры. */
function textOf(markup: string) {
	return markup.replace(/<[^>]+>/g, '')
}

describe('maskLineTags', () => {
	it('keeps a space between lines in the page text', () => {
		const { l } = maskLineTags()
		const markup = renderToStaticMarkup(
			<>
				{l('Собираю веб-продукты')}
				{l('целиком')}
			</>
		)
		expect(textOf(markup)).toBe('Собираю веб-продукты целиком ')
	})

	it('keeps a space after soft lines', () => {
		const { soft } = maskLineTags()
		const markup = renderToStaticMarkup(
			<>
				{soft('Инженерия')}
				{soft('внутри.')}
			</>
		)
		expect(textOf(markup)).toBe('Инженерия внутри. ')
	})
})
