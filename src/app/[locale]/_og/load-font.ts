/**
 * Шрифт для превью ссылки из Google Fonts: Satori не читает woff2 из next/font,
 * а без браузерного User-Agent API отдаёт TrueType, урезанный до нужных букв.
 */
export async function loadGoogleFont(
	family: string,
	weight: number,
	text: string
) {
	const query = new URLSearchParams({
		family: `${family}:wght@${weight}`,
		text
	})
	const css = await fetch(
		`https://fonts.googleapis.com/css2?${query.toString()}`
	).then(response => response.text())
	const url = css.match(
		/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/
	)?.[1]
	if (!url) throw new Error(`Font not found: ${family} ${weight}`)
	return fetch(url).then(response => response.arrayBuffer())
}
