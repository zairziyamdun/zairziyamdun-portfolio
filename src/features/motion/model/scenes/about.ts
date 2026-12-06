import { drawSchematic } from '../draw'
import { dur, ease, SCRUB } from '../tokens'
import type { Scene } from '../types'

/**
 * Девиз в двух почерках: «простая» половина режется из-под маски ровно,
 * «инженерная» проявляется по словам, без наклонов и разброса. Слева
 * чертится фасад и в нём зажигается окно; заметки о характере проводятся
 * линиями справа налево, цитата открывается вслед за красной чертой.
 */
export const aboutScene: Scene = (
	root,
	{ gsap, SplitText, desktop, depth }
) => {
	const q = gsap.utils.selector(root)
	const photo = q('[data-a="photo"]')[0]
	const soft = SplitText.create(q('[data-a="title"] .r-soft > *'), {
		type: 'words'
	})

	const tl = gsap.timeline({
		defaults: { ease: ease.cut, duration: dur.reveal },
		scrollTrigger: { trigger: root, start: 'top 75%' }
	})
	tl.from(photo, {
		clipPath: 'inset(100% 0% 0% 0%)',
		ease: ease.expressive,
		duration: dur.editorial
	})
		.from(q('[data-a="label"]'), { opacity: 0, x: -20, ease: ease.flow }, 0.2)
		.from(
			q('[data-a="title"] .r-line > *'),
			{ yPercent: 110, stagger: 0.09, ease: ease.precision, duration: 0.8 },
			0.25
		)
		.from(
			soft.words,
			{ opacity: 0, y: 20, stagger: 0.07, ease: ease.flow },
			0.6
		)
		.from(q('[data-a="intro"]'), { opacity: 0, y: 20, ease: ease.flow }, 0.8)
	if (photo) drawSchematic(tl, photo, 0.3, dur.expressive * 1.2)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: q('[data-a="note"]')[0], start: 'top 88%' }
		})
		.from(q('[data-a="note-rule"]'), {
			scaleX: 0,
			transformOrigin: '100% 50%',
			stagger: 0.08,
			ease: ease.precision
		})
		.from(
			q('[data-a="note"] > :not([data-a])'),
			{ opacity: 0, y: 12, stagger: 0.04, ease: ease.flow },
			0.15
		)

	gsap
		.timeline({
			defaults: { ease: ease.cut, duration: dur.reveal },
			scrollTrigger: { trigger: q('[data-a="quote"]')[0], start: 'top 85%' }
		})
		.from(q('[data-a="quote-bar"]'), {
			scaleY: 0,
			transformOrigin: '50% 0%',
			ease: ease.expressive
		})
		.from(
			q('[data-a="quote"] blockquote'),
			{
				clipPath: 'inset(0% 100% 0% 0%)',
				ease: ease.expressive,
				duration: dur.editorial
			},
			0.2
		)
		.from(
			q('[data-a="quote"] figcaption'),
			{ opacity: 0, ease: ease.flow },
			0.8
		)

	if (!desktop || !depth) return
	// На скролле движется только чертёж: текст стоит на месте, его удобно читать.
	gsap.fromTo(
		q('[data-a="photo-media"]'),
		{ yPercent: -5 },
		{
			yPercent: 5,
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
