/**
 * Чистая логика «шифрации» текста при смене языка: какие символы шумят,
 * а какие уже раскрыты. DOM — в `cipher-dom.ts`.
 */

// Кириллица и латиница вперемешку: шум читается как «перевод в процессе».
const GLYPHS =
	'АБВГДЖЗИКЛМНПРСТУФХЦЧШЭЮЯҚҒҰӘABDEFGHJKLMNPQRSTUVWXYZ0123456789#%&+=<>'

/** Пробелы и знаки препинания не шумят: строки сохраняют форму. */
export function isKept(char: string) {
	return /[\s.,:;!?—–\-·/()«»"'*↗→↓↘|]/u.test(char)
}

/** Случайный знак шума в регистре исходного символа. */
export function noiseFor(char: string, random: () => number) {
	const glyph = GLYPHS[Math.floor(random() * GLYPHS.length)] ?? '#'
	return char === char.toLowerCase() && char !== char.toUpperCase()
		? glyph.toLowerCase()
		: glyph
}

/**
 * Порог раскрытия каждого символа (0–1): текст дешифруется слева направо,
 * с разбросом, чтобы буквы проявлялись не строго по очереди.
 */
export function revealOrder(length: number, random: () => number) {
	return Array.from(
		{ length },
		(_, index) => (index / Math.max(1, length)) * 0.7 + random() * 0.3
	)
}

/** Кадр дешифровки: раскрытые символы — из цели, остальные — шум. */
export function decodeFrame(
	target: string,
	progress: number,
	order: number[],
	random: () => number
) {
	let out = ''
	for (const [index, char] of [...target].entries()) {
		out +=
			isKept(char) || progress >= (order[index] ?? 0)
				? char
				: noiseFor(char, random)
	}
	return out
}
