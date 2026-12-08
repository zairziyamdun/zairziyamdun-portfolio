/**
 * Траектории считаются от вёрстки, а не от текущего кадра: из прямоугольника
 * вычитается сдвиг, который уже поставила анимация.
 */
export type Box = { left: number; right: number }

/** Сдвиг по X, который уводит элемент целиком за правый край экрана. */
export function offRight(box: Box, currentX: number, viewport: number) {
	return Math.max(0, viewport - (box.left - currentX))
}

/** Сдвиг по X, который уводит элемент целиком за левый край экрана. */
export function offLeft(box: Box, currentX: number) {
	return Math.min(0, -(box.right - currentX))
}

/** Доля траектории: на узком экране плоскости выезжают не целиком. */
export function scaleTravel(distance: number, share: number) {
	return Math.round(distance * share)
}
