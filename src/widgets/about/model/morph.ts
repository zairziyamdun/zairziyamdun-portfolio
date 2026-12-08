/**
 * Геометрия Engineering Morph на сетке фасада (`Schematic kind="facade"`,
 * viewBox 480×600): освещённое окно делится на модули, модули по линиям
 * сетки расходятся в ячейки фасада и возвращаются обратно.
 */
export type Rect = { x: number; y: number; width: number; height: number }

/** Пилоны и перекрытия фасада — те же координаты, что в схеме. */
export const COLUMNS = [0, 64, 112, 192, 232, 328, 360, 480] as const
export const FLOORS = [60, 150, 240, 330, 420] as const

/** Окно — простая форма в начале и в конце. */
export const WINDOW: Rect = { x: 232, y: 240, width: 96, height: 180 }

/** Окно режется на 2 × 3 модуля. */
export const SPLIT = { cols: 2, rows: 3 } as const

/** Отступ модуля от линий ячейки: сетка остаётся видна. */
export const INSET = 6

/**
 * Ячейки назначения: лестница вдоль диагонали фасада — от нижнего левого
 * пролёта к верхнему правому. Индексы — номера пилонов и перекрытий.
 */
const TARGETS = [
	{ col: 2, floor: 2 },
	{ col: 2, floor: 3 },
	{ col: 4, floor: 1 },
	{ col: 6, floor: 1 },
	{ col: 0, floor: 3 },
	{ col: 6, floor: 0 }
] as const

/** Модуль окна по номеру: слева направо, сверху вниз. */
export function moduleRect(index: number): Rect {
	const width = WINDOW.width / SPLIT.cols
	const height = WINDOW.height / SPLIT.rows
	return {
		x: WINDOW.x + (index % SPLIT.cols) * width,
		y: WINDOW.y + Math.floor(index / SPLIT.cols) * height,
		width,
		height
	}
}

/** Ячейка фасада между пилонами col, col+1 и перекрытиями floor, floor+1. */
export function cellRect(col: number, floor: number, inset = INSET): Rect {
	const left = COLUMNS[col] ?? 0
	const right = COLUMNS[col + 1] ?? left
	const top = FLOORS[floor] ?? 0
	const bottom = FLOORS[floor + 1] ?? top
	return {
		x: left + inset,
		y: top + inset,
		width: right - left - inset * 2,
		height: bottom - top - inset * 2
	}
}

/** Модуль с зазором — момент, когда форма распадается на части. */
export function shrink(rect: Rect, gap: number): Rect {
	return {
		x: rect.x + gap,
		y: rect.y + gap,
		width: rect.width - gap * 2,
		height: rect.height - gap * 2
	}
}

export type Module = { from: Rect; to: Rect }

export const MODULES: Module[] = TARGETS.map(({ col, floor }, index) => ({
	from: moduleRect(index),
	to: cellRect(col, floor)
}))

const center = ({ x, y, width, height }: Rect) => ({
	x: x + width / 2,
	y: y + height / 2
})

/**
 * Связи между модулями в собранной структуре — только горизонтали и
 * вертикали, от центра к центру: инженерия внутри видна как разводка.
 */
export function wiring(modules: Module[]) {
	const points = [...modules]
		.map(module => center(module.to))
		.sort((a, b) => a.x - b.x || b.y - a.y)
	const [first, ...rest] = points
	if (!first) return ''
	let path = `M${first.x} ${first.y}`
	let y = first.y
	for (const point of rest) {
		path += ` H${point.x}`
		if (point.y !== y) path += ` V${point.y}`
		y = point.y
	}
	return path
}
