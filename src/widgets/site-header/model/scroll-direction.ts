/** Сколько пикселей нужно прокрутить в одну сторону, чтобы шапка отреагировала. */
export const HIDE_THRESHOLD = 12

export type ScrollTrack = { lastY: number; travel: number }

/**
 * Решение по одному событию прокрутки: путь копится, пока направление то же,
 * поэтому мелкие случайные колебания не дёргают шапку. Возвращает новое
 * состояние и команду: спрятать, показать или ничего.
 */
export function trackScroll(
	track: ScrollTrack,
	y: number,
	topZone: number
): { track: ScrollTrack; action: 'hide' | 'show' | null } {
	if (y <= topZone) return { track: { lastY: y, travel: 0 }, action: 'show' }
	const delta = y - track.lastY
	const sameWay = Math.sign(delta) === Math.sign(track.travel)
	const travel = (sameWay ? track.travel : 0) + delta
	const next = { lastY: y, travel }
	if (travel >= HIDE_THRESHOLD) return { track: next, action: 'hide' }
	if (travel <= -HIDE_THRESHOLD) return { track: next, action: 'show' }
	return { track: next, action: null }
}
