import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'
import type { Project } from '@/entities/project/model/projects'
import { findWork } from '@/entities/project/model/works'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { Schematic } from '@/shared/ui/schematic'

/**
 * Конец кейса — не тупик: следующий кейс постерным кеглем (название и схема
 * переезжают в его шапку) и прямой призыв обсудить похожую задачу.
 */
export function CaseNext({ next }: { next: Project }) {
	const t = useTranslations()
	const schematic = findWork(next.slug).schematic ?? 'catalog'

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
								share="morph"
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
							share="morph"
							default="none"
						>
							<span className="block">
								<Schematic kind={schematic} />
							</span>
						</ViewTransition>
					</span>
				</Link>
			</nav>
			<aside className="bg-crimson px-4 py-12 text-crimson-fg sm:px-8 lg:px-10 lg:py-16">
				<div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-7">
						<p className="display-type text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.9]">
							{t('case.discussTitle')}
						</p>
						<p className="mt-4 max-w-[44ch] text-[1.0625rem]">
							{t('case.discussText')}
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
						<a
							href={`mailto:${site.email}`}
							className="group flex h-13 items-center gap-4 bg-crimson-fg px-6 font-medium text-[0.875rem] text-crimson uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-band hover:text-band-fg active:scale-[0.97]"
						>
							{t('actions.write')}
							<span aria-hidden="true">↗</span>
						</a>
						<Link
							href={{ pathname: '/', hash: 'contact' }}
							className="u-link flex min-h-11 items-center font-medium text-[0.875rem] uppercase tracking-wide"
						>
							{t('nav.contact')}
						</Link>
					</div>
				</div>
			</aside>
		</>
	)
}
