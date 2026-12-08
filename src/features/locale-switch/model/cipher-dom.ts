import { decodeFrame, revealOrder } from './cipher'

/** Шаг смены шума: каждый шаг — пересчёт вёрстки, поэтому не каждый кадр. */
const TICK_MS = 60
/** Дешифровка нового языка. */
const DECODE_MS = 550
/** Шум старого языка не держится дольше, даже если навигация зависла. */
const NOISE_LIMIT_MS = 3000
/** Новый layout должен появиться вскоре после клика, иначе это не смена языка. */
const FRESH_MS = 4000
/** Сверх этого числа узлов эффект не заметен, а кадр становится дорогим. */
const NODE_LIMIT = 250

const SKIP = new Set([
	'SCRIPT',
	'STYLE',
	'NOSCRIPT',
	'TEXTAREA',
	'TITLE',
	'SVG'
])

type Entry = { node: Text; target: string; written: string; order: number[] }
/** Секция, которая была в кадре, и её смещение от верха окна. */
type Anchor = { index: number; top: number }

let switchedAt = 0
let anchor: Anchor | null = null
let stopNoise: (() => void) | null = null

// Next держит прошлые страницы скрытыми в DOM (Activity) — считаем только видимые секции.
const sections = () =>
	[...document.querySelectorAll('main section')].filter(section =>
		section.checkVisibility()
	)

function inView(element: Element) {
	const rect = element.getBoundingClientRect()
	return (
		rect.width > 0 &&
		rect.height > 0 &&
		rect.bottom > 0 &&
		rect.top < window.innerHeight &&
		rect.right > 0 &&
		rect.left < window.innerWidth
	)
}

/**
 * Текстовые узлы в окне. Элемент вне окна отсекается вместе со всем
 * поддеревом — обход не проверяет тысячи узлов остальной страницы.
 */
function visibleTextNodes() {
	const nodes: Text[] = []
	const walker = document.createTreeWalker(
		document.body,
		NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
		{
			acceptNode: node => {
				if (node instanceof Text)
					return node.nodeValue?.trim()
						? NodeFilter.FILTER_ACCEPT
						: NodeFilter.FILTER_SKIP
				const element = node as Element
				if (SKIP.has(element.tagName.toUpperCase()))
					return NodeFilter.FILTER_REJECT
				// Обёртки с display: contents не имеют рамки — смотрим их детей.
				if (getComputedStyle(element).display === 'contents')
					return NodeFilter.FILTER_SKIP
				return inView(element)
					? NodeFilter.FILTER_SKIP
					: NodeFilter.FILTER_REJECT
			}
		}
	)
	for (
		let node = walker.nextNode();
		node && nodes.length < NODE_LIMIT;
		node = walker.nextNode()
	)
		nodes.push(node as Text)
	return nodes
}

/**
 * Цикл по узлам: пишет кадр, пока узел не изменил кто-то другой (React).
 * Возвращает остановку, которая возвращает узлам их текст.
 */
function animate(
	entries: Entry[],
	frame: (entry: Entry, elapsed: number) => string,
	duration: number
) {
	const start = performance.now()
	let lastTick = -1
	let raf = 0
	const restore = () => {
		cancelAnimationFrame(raf)
		for (const entry of entries)
			if (entry.node.nodeValue === entry.written)
				entry.node.nodeValue = entry.target
	}
	const write = (elapsed: number) => {
		for (const entry of entries) {
			// Узел обновил React — его текст важнее эффекта.
			if (entry.node.nodeValue !== entry.written) continue
			entry.written = frame(entry, elapsed)
			entry.node.nodeValue = entry.written
		}
	}
	const loop = (now: number) => {
		const elapsed = Math.max(0, now - start)
		if (elapsed >= duration) return restore()
		const tick = Math.floor(elapsed / TICK_MS)
		if (tick !== lastTick) {
			lastTick = tick
			write(elapsed)
		}
		raf = requestAnimationFrame(loop)
	}
	// Первый кадр — сразу: иначе до ближайшего rAF текст успел бы отрисоваться целиком.
	write(0)
	lastTick = 0
	raf = requestAnimationFrame(loop)
	return restore
}

function collect(): Entry[] {
	return visibleTextNodes().map(node => {
		const target = node.nodeValue ?? ''
		return {
			node,
			target,
			written: target,
			order: revealOrder([...target].length, Math.random)
		}
	})
}

/**
 * Клик по другому языку: запоминается секция в кадре — новый layout
 * вернёт к ней прокрутку, а не откроется сверху.
 */
export function markLocaleSwitch() {
	switchedAt = performance.now()
	const list = sections()
	const index = list.findIndex(
		section => section.getBoundingClientRect().bottom > 0
	)
	const section = list[index]
	anchor = section ? { index, top: section.getBoundingClientRect().top } : null
}

/** Видимый текст уходит в шум, пока грузится новая локаль. */
export function encryptPage() {
	stopNoise?.()
	stopNoise = animate(
		collect(),
		entry => decodeFrame(entry.target, 0, entry.order, Math.random),
		NOISE_LIMIT_MS
	)
}

/** Был ли только что клик по другому языку. */
export function isLocaleSwitch() {
	return switchedAt > 0 && performance.now() - switchedAt < FRESH_MS
}

/** Возвращает прокрутку к секции, которая была в кадре до смены языка. */
export function restoreAnchor() {
	if (!anchor) return
	const section = sections()[anchor.index]
	if (!section) return
	window.scrollTo({
		top: section.getBoundingClientRect().top + window.scrollY - anchor.top,
		behavior: 'instant'
	})
}

/** Флаг снимается отдельно: повторный запуск эффекта (StrictMode) должен увидеть его. */
export function consumeLocaleSwitch() {
	switchedAt = 0
	anchor = null
}

/** Новый язык на месте: шум старого останавливается, видимый текст дешифруется. */
export function decryptPage() {
	stopNoise?.()
	stopNoise = null
	return animate(
		collect(),
		(entry, elapsed) =>
			decodeFrame(entry.target, elapsed / DECODE_MS, entry.order, Math.random),
		DECODE_MS
	)
}
