import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Обложка: шторка красной поверхности, имя собирается встречными волнами
 * букв, портрет въезжает справа, координаты «досчитываются». При уходе
 * со скроллом имя расходится в стороны, слои уходят с разной скоростью.
 */
export const heroScene: Scene = (root, { gsap, SplitText, desktop, depth }) => {
	const q = gsap.utils.selector(root)
	const first = SplitText.create(q('[data-a="first"]'), {
		type: 'chars',
		mask: 'chars'
	})
	const last = SplitText.create(q('[data-a="last"]'), {
		type: 'chars',
		mask: 'chars'
	})

	const tl = gsap.timeline({
		defaults: { ease: ease.cut, duration: dur.reveal }
	})
	tl.from(q('[data-a="surface"]'), {
		scaleY: 0,
		transformOrigin: '50% 100%',
		ease: ease.expressive,
		duration: dur.editorial
	})
		.from(q('[data-a="label"]'), { opacity: 0, x: -24, duration: 0.6 }, 0.05)
		.from(first.chars, { yPercent: 110, stagger: 0.045 }, 0.12)
		.from(
			last.chars,
			{ yPercent: -110, stagger: { each: 0.035, from: 'end' } },
			0.22
		)
		.from(
			q('[data-a="portrait"]'),
			{
				xPercent: 22,
				clipPath: 'inset(0% 0% 0% 100%)',
				ease: ease.cut,
				duration: dur.editorial
			},
			0.3
		)
		.from(
			q('[data-a="asterisk"]'),
			{ rotation: -270, scale: 0, ease: ease.snap, duration: 1 },
			0.45
		)
		.from(
			q('[data-a="cross-y"]'),
			{
				scaleY: 0,
				transformOrigin: '50% 0%',
				ease: ease.precision,
				duration: 0.6
			},
			0.6
		)
		.from(
			q('[data-a="cross-x"]'),
			{
				scaleX: 0,
				transformOrigin: '0% 50%',
				ease: ease.precision,
				duration: 0.6
			},
			0.7
		)
		.from(
			q('[data-a="focus-rule"]'),
			{
				scaleY: 0,
				transformOrigin: '50% 0%',
				ease: ease.precision,
				duration: 0.6
			},
			0.55
		)
		.from(q('[data-a="focus"]'), { yPercent: 110, stagger: 0.07 }, 0.65)
		.from(
			q('[data-a="statement"] .r-line > *'),
			{ yPercent: 110, stagger: 0.08 },
			0.7
		)
		.from(
			q('[data-a="arrow"]'),
			{ x: -24, y: 24, opacity: 0, ease: ease.snap, duration: 0.7 },
			0.85
		)
		.from(q('[data-a="sub"]'), { x: 32, opacity: 0, ease: ease.flow }, 0.9)

	// Координаты «досчитываются» — техническая маркировка оживает последней.
	const coords = q('[data-a="coord"]')
	const texts = coords.map(coord => coord.textContent ?? '')
	for (const [index, coord] of coords.entries()) {
		coord.textContent = ''
		tl.to(
			coord,
			{
				duration: 0.9,
				ease: 'none',
				scrambleText: { text: texts[index], chars: '0123456789.°', speed: 0.6 }
			},
			0.8 + index * 0.12
		)
	}

	const restore = () => {
		for (const [index, coord] of coords.entries())
			coord.textContent = texts[index]
	}

	if (!desktop) {
		gsap.to(q('[data-a="first"]'), {
			xPercent: -6,
			ease: 'none',
			scrollTrigger: {
				trigger: root,
				start: 'top top',
				end: 'bottom top',
				scrub: SCRUB
			}
		})
		return restore
	}

	if (!depth) return restore
	// Уход со скроллом: имя расходится встречно, поверхность быстрее портрета.
	const out = gsap.timeline({
		defaults: { ease: 'none' },
		scrollTrigger: {
			trigger: root,
			start: 'top top',
			end: 'bottom top',
			scrub: SCRUB
		}
	})
	out
		.to(q('[data-a="first"]'), { xPercent: -16 }, 0)
		.to(q('[data-a="last"]'), { xPercent: 9 }, 0)
		.to(q('[data-a="surface-layer"]'), { yPercent: -16, scale: 1.04 }, 0)
		.to(q('[data-a="portrait"]'), { yPercent: -5 }, 0)
		.to(q('[data-a="coords"]'), { yPercent: -220 }, 0)
		.to(q('[data-a="bottom"]'), { y: -48 }, 0)

	return restore
}
