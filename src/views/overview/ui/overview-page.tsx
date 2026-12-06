import { MotionDirector } from '@/features/motion/ui/motion-director'
import { About } from '@/widgets/about/ui/about'
import { Capabilities } from '@/widgets/capabilities/ui/capabilities'
import { Contact } from '@/widgets/contact/ui/contact'
import { Experience } from '@/widgets/experience/ui/experience'
import { Featured } from '@/widgets/featured/ui/featured'
import { Hero } from '@/widgets/hero/ui/hero'
import { ProofStrip } from '@/widgets/proof-strip/ui/proof-strip'
import { WorkSection } from '@/widgets/work/ui/work'

/**
 * Главная: кто я и чем полезен → главный кейс → остальные проекты →
 * что решаю → путь и стек → характер и подход → прямой контакт.
 */
export function OverviewPage() {
	return (
		<>
			<Hero />
			<ProofStrip />
			<Featured />
			<WorkSection />
			<Capabilities />
			<Experience />
			<About />
			<Contact />
			<MotionDirector />
		</>
	)
}
