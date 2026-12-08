/**
 * Геометрия листа, намотанного на валик у линии изгиба. Ось валика
 * горизонтальна и лежит за плоскостью экрана на глубине радиуса: всё, что
 * ниже линии, сворачивается от зрителя. `s` — путь по листу ниже линии, px.
 */
export function rollPoint(s: number, radius: number) {
	if (s <= 0) return { y: s, z: 0, angle: 0 }
	const angle = s / radius
	return {
		y: radius * Math.sin(angle),
		z: -radius * (1 - Math.cos(angle)),
		angle
	}
}

/** Угол, после которого полоса гаснет: она уходит за валик и видна изнанкой. */
const FADE_FROM = Math.PI * 0.42
const FADE_SPAN = Math.PI * 0.16

/** Прозрачность полосы по углу намотки: у края валика лист растворяется. */
export function rollOpacity(angle: number) {
	if (angle <= FADE_FROM) return 1
	return Math.max(0, 1 - (angle - FADE_FROM) / FADE_SPAN)
}

/**
 * Линия изгиба для карточки: обычно на доле высоты экрана, но не выше
 * положения низа карточки при полной прокрутке — иначе карточки у конца
 * страницы так и остались бы согнутыми.
 */
export function bendLine({
	viewport,
	share,
	bottom,
	scrollY,
	maxScroll
}: {
	viewport: number
	share: number
	bottom: number
	scrollY: number
	maxScroll: number
}) {
	const bottomAtEnd = bottom + scrollY - maxScroll
	return Math.max(viewport * share, bottomAtEnd + 1)
}

/** Границы полос по высоте карточки: примерно `step` px, но не больше `max` полос. */
export function stripBounds(height: number, step: number, max: number) {
	const count = Math.max(1, Math.min(max, Math.ceil(height / step)))
	const size = height / count
	return Array.from({ length: count }, (_, index) => ({
		top: index * size,
		height: size
	}))
}
