import { ArchitectureSchema } from '@/widgets/architecture-schema/ui/architecture-schema'
import { Contact } from '@/widgets/contact/ui/contact'
import { ExperienceTimeline } from '@/widgets/experience-timeline/ui/experience-timeline'
import { Profile } from '@/widgets/profile/ui/profile'
import { SelectedProjects } from '@/widgets/selected-projects/ui/selected-projects'
import { StackList } from '@/widgets/stack-list/ui/stack-list'

/** Длинная главная: доказательства сверху, подробности — ниже и в кейсах. */
export function OverviewPage() {
	return (
		<>
			<Profile />
			<SelectedProjects index={2} />
			<ExperienceTimeline index={3} />
			<ArchitectureSchema index={4} />
			<StackList index={5} />
			<Contact index={6} />
		</>
	)
}
