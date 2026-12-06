/** Номер видимой карточки по прокрутке ленты: шаг — ширина карточки с зазором. */
export function slideIndex(scrollLeft: number, step: number, count: number) {
	if (step <= 0 || count <= 0) return 0
	return Math.min(count - 1, Math.max(0, Math.round(scrollLeft / step)))
}

/** Счётчик в два знака, как на обложке: `01`, `04`. */
export function padIndex(value: number) {
	return String(value).padStart(2, '0')
}
