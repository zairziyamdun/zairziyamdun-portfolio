import { drawSchematic } from '../draw'
import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Главный кейс: тёмная полоса поднимается шторкой, название выходит из-под
 * маски крупным разрезом, решения проводятся линиями сверху вниз; справа
 * рамка открывается и в ней чертится схема модуля. На скролле схема идёт
 * медленнее текста — окно в продукт, а не картинка.
 */
export const featuredScene: Scene = (root, { gsap, desktop, depth }) => {
	const q = gsap.utils.selector(root)
	const figure = q('[data-a="figure"]')[0]

	const tl = gsap.timeline({
		defaults: { ease: ease.cut, duration: dur.reveal },
		scrollTrigger: { trigger: root, start: 'top 78%' }
	})
	tl.from(q('[data-a="band"]'), {
		clipPath: 'inset(100% 0% 0% 0%)',
		ease: ease.expressive,
		duration: dur.editorial
	})
		.from(
			q('[data-a="rule"]'),
			{ scaleX: 0, transformOrigin: '0% 50%', ease: ease.precision },
			0.35
		)
		.from(
			q('[data-a="label"]'),
			{ opacity: 0, y: 12, stagger: 0.1, ease: ease.flow },
			0.45
		)
		.from(q('[data-a="type"]'), { opacity: 0, ease: ease.flow }, 0.55)
		.from(
			q('[data-a="name"]'),
			{ yPercent: 110, duration: dur.editorial },
			0.55
		)
		.from(q('[data-a="summary"]'), { opacity: 0, y: 24, ease: ease.flow }, 0.8)
		.from(
			q('[data-a="point-rule"]'),
			{
				scaleX: 0,
				transformOrigin: '0% 50%',
				stagger: 0.1,
				ease: ease.precision
			},
			0.85
		)
		.from(
			q('[data-a="point"] > :not([data-a])'),
			{ opacity: 0, y: 12, stagger: 0.05, ease: ease.flow },
			0.95
		)
		.from(
			q('[data-a="meta"], [data-a="actions"] > *'),
			{ opacity: 0, y: 16, stagger: 0.08, ease: ease.flow },
			1.2
		)
		.from(
			figure,
			{
				clipPath: desktop ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)',
				ease: ease.expressive,
				duration: dur.editorial
			},
			0.5
		)
	if (figure) drawSchematic(tl, figure, 0.9)
	tl.from(q('[data-a="caption"]'), { opacity: 0, ease: ease.flow }, 1.8)

	if (!depth) return
	gsap.fromTo(
		q('[data-a="figure-media"]'),
		{ yPercent: -4 },
		{
			yPercent: 4,
			ease: 'none',
			immediateRender: false,
			scrollTrigger: {
				trigger: root,
				start: 'top bottom',
				end: 'bottom top',
				scrub: SCRUB
			}
		}
	)
}
