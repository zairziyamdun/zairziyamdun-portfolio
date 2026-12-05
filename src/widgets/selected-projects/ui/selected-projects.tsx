import { useTranslations } from 'next-intl'
import { projects } from '@/entities/project/model/projects'
import { ProjectRow } from '@/entities/project/ui/project-row'
import { Section } from '@/shared/ui/section'

export function SelectedProjects({ index }: { index: number }) {
	const t = useTranslations('sections.projects')

	return (
		<Section
			id="projects"
			index={index}
			title={t('title')}
			lead={t('lead')}
		>
			<div>
				{projects.map((project, i) => (
					<ProjectRow
						key={project.slug}
						project={project}
						index={i + 1}
					/>
				))}
			</div>
		</Section>
	)
}
