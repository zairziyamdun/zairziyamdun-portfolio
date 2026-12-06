/** GSAP грузится отдельным чанком и только когда движение включено. */
export async function loadGsap() {
	const [{ gsap }, { ScrollTrigger }, { SplitText }, { ScrambleTextPlugin }] =
		await Promise.all([
			import('gsap'),
			import('gsap/ScrollTrigger'),
			import('gsap/SplitText'),
			import('gsap/ScrambleTextPlugin')
		])
	gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)
	return { gsap, ScrollTrigger, SplitText }
}
