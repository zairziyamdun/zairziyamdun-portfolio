import { useTranslations } from 'next-intl'
import { Section } from '@/shared/ui/section'
import { stackGroups } from '../model/stack'

export function StackList({ index }: { index: number }) {
	const t = useTranslations()

	return (
		<Section
			id="stack"
			index={index}
			title={t('sections.stack.title')}
			lead={t('sections.stack.lead')}
		>
			<dl className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
				{stackGroups.map(group => (
					<div
						key={group.key}
						className="bg-bg p-5"
					>
						<dt className="label-mono text-fg-muted">
							{t(`stackGroups.${group.key}`)}
						</dt>
						<dd className="mt-4">
							<ul className="grid gap-1.5">
								{group.items.map(item => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</dd>
					</div>
				))}
			</dl>
		</Section>
	)
}
