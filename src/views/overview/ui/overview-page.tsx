import { MotionDirector } from '@/features/motion/ui/motion-director'
import { About } from '@/widgets/about/ui/about'
import { Capabilities } from '@/widgets/capabilities/ui/capabilities'
import { Contact } from '@/widgets/contact/ui/contact'
import { Experience } from '@/widgets/experience/ui/experience'
import { Hero } from '@/widgets/hero/ui/hero'
import { ProofStrip } from '@/widgets/proof-strip/ui/proof-strip'
import { WorkSection } from '@/widgets/work/ui/work'

/** Главная по эталону: обложка, факты, проекты, философия; ниже — услуги, опыт и финал. */
export function OverviewPage() {
	return (
		<>
			<Hero />
			<ProofStrip />
			<WorkSection />
			<About />
			<Capabilities />
			<Experience />
			<Contact />
			<MotionDirector />
		</>
	)
}
