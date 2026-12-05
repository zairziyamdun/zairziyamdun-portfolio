type Point = { x: number; y: number }
type Box = { left: number; top: number; width: number; height: number }
type Viewport = { width: number; height: number }

/** Насколько далеко глаза уходят от центра, в единицах viewBox робота. */
export const GAZE_LIMIT = { x: 6, y: 4 }

const clamp = (value: number) => Math.max(-1, Math.min(1, value))

/**
 * Смещение взгляда к указателю: расстояние нормируется на половину экрана,
 * чтобы робот «замечал» курсор в любом месте страницы, а не только рядом.
 */
export function gazeOffset(pointer: Point, box: Box, viewport: Viewport) {
	const dx = pointer.x - (box.left + box.width / 2)
	const dy = pointer.y - (box.top + box.height / 2)
	const x = clamp(dx / Math.max(viewport.width / 2, 1)) * GAZE_LIMIT.x
	const y = clamp(dy / Math.max(viewport.height / 2, 1)) * GAZE_LIMIT.y
	return { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 }
}
