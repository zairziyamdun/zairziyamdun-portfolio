import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import type { Project } from '@/entities/project/model/projects'
import { ProjectVisual } from '@/entities/project/ui/project-visual'
import { Link } from '@/shared/i18n/navigation'
import { MORPH_SHARE } from '@/shared/lib/view-transition'
import { DiscussCta } from '@/widgets/discuss-cta/ui/discuss-cta'

/**
 * Конец кейса — не тупик: следующий кейс постерным кеглем (название и кадр
 * переезжают в его шапку), выход в каталог и прямой призыв обсудить задачу.
 */
export function CaseNext({ next }: { next: Project }) {
	const t = useTranslations()

	return (
		<>
			<nav
				aria-label={t('case.next')}
				className="overflow-x-clip border-border border-t px-4 py-12 sm:px-8 lg:px-10 lg:py-16"
			>
				<Link
					href={`/projects/${next.slug}`}
					className="group grid items-end gap-8 lg:grid-cols-12 lg:gap-10"
				>
					<span className="grid gap-3 lg:col-span-7">
						<span className="label-mono text-fg-muted">{t('case.next')}</span>
						<span className="display-type inline-flex items-baseline gap-4 text-[clamp(4rem,12vw,10rem)] leading-[0.84] transition-colors duration-(--dur-fast) group-hover:text-accent">
							<ViewTransition
								name={`project-title-${next.slug}`}
								share={MORPH_SHARE}
								default="none"
							>
								<span className="inline-block">{next.name}</span>
							</ViewTransition>
							<span
								aria-hidden="true"
								className="text-[0.5em] transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-3"
							>
								→
							</span>
						</span>
						<span className="max-w-[48ch] text-base text-fg-muted">
							{t(`projects.${next.slug}.type`)}
						</span>
					</span>
					<span className="hidden border border-border p-[5%] text-fg-muted lg:col-span-5 lg:block">
						<ViewTransition
							name={`project-media-${next.slug}`}
							share={MORPH_SHARE}
							default="none"
						>
							<span className="block">
								<ProjectVisual
									slug={next.slug}
									sizes="38vw"
								/>
							</span>
						</ViewTransition>
					</span>
				</Link>
				<Link
					href="/projects"
					className="label-mono mt-10 inline-flex min-h-6 items-center gap-3 text-fg-muted hover:text-fg pointer-coarse:min-h-11"
				>
					{t('work.all')}
					<span aria-hidden="true">→</span>
				</Link>
			</nav>
			<DiscussCta />
		</>
	)
}
