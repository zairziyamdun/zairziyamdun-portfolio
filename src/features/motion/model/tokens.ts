/**
 * Кривые и длительности GSAP-сцен — те же роли, что CSS-токены в globals.css
 * (MOTION_SPEC §2): Cut — типографика и линии, Flow — изображения и поверхности.
 */
export const ease = {
	cut: 'expo.out',
	precision: 'power3.inOut',
	flow: 'power2.out',
	expressive: 'expo.inOut',
	snap: 'back.out(1.8)',
	elastic: 'elastic.out(1, 0.55)'
} as const

export const dur = {
	micro: 0.2,
	reveal: 0.9,
	editorial: 1.2,
	expressive: 1.4
} as const

/** Плавность скраба: связь со скроллом с лёгкой инерцией, без перехвата прокрутки. */
export const SCRUB = 0.8

/** Псевдослучайное, но стабильное смещение для «сборки» из отдельных элементов. */
export function scatter(index: number, amplitude: number) {
	const value = Math.sin(index * 12.9898) * 43758.5453
	return (value - Math.floor(value) - 0.5) * 2 * amplitude
}
