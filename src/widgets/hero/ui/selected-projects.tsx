import { useTranslations } from 'next-intl'
import { showcase } from '@/entities/project/model/showcase'
import { findWork } from '@/entities/project/model/works'
import { ProjectLink } from '@/entities/project/ui/project-link'
import { ProjectVisual } from '@/entities/project/ui/project-visual'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { CarouselControls } from './carousel-controls'

const SELECTED = showcase.hero

const TRACK_ID = 'hero-projects'

const cardClass =
	'group flex h-28 border border-band-border bg-band transition-colors duration-(--dur-fast) hover:border-band-muted sm:h-32'

/** Карточка: название и одна строка о продукте слева, кадр продукта справа. */
function ProjectCard({ slug }: { slug: (typeof SELECTED)[number] }) {
	const t = useTranslations('hero.selected')
	const work = findWork(slug)
	const body = (
		<>
			<span className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-4 sm:p-5">
				{/* Длинное имя обрезается: кадр справа держит карточкам одну ширину. */}
				<span className="truncate font-bold text-[1.375rem] leading-tight tracking-tight">
					{work.name}
				</span>
				<span className="text-[0.75rem] leading-snug text-band-muted">
					{t(`items.${slug}`)}{' '}
					<span
						aria-hidden="true"
						className="text-band-fg"
					>
						{work.caseSlug ? '→' : '↗'}
					</span>
				</span>
			</span>
			<span className="relative w-[44%] shrink-0 overflow-hidden text-band-muted grayscale">
				<ProjectVisual
					slug={slug}
					sizes="12rem"
				/>
				{/* Тонировка в цвет обложки, чтобы кадры разных продуктов читались одной серией. */}
				<span
					aria-hidden="true"
					className="absolute inset-0 bg-crimson opacity-0 mix-blend-multiply transition-opacity duration-(--dur-fast) group-hover:opacity-60"
				/>
			</span>
		</>
	)

	return (
		<ProjectLink
			work={work}
			arrow={false}
			className={cardClass}
		>
			{body}
		</ProjectLink>
	)
}

/** Последняя карточка ленты — выход в каталог: до неё естественно долистать. */
function AllProjectsCard() {
	const t = useTranslations('hero.selected')

	return (
		<Link
			href="/projects"
			className={cn(
				cardClass,
				'flex-col justify-between bg-crimson p-4 text-crimson-fg hover:bg-band-fg hover:text-band sm:p-5'
			)}
		>
			<span className="label-mono flex justify-end">
				<span
					aria-hidden="true"
					className="transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-x-0.5"
				>
					→
				</span>
			</span>
			<span className="font-bold text-[1.375rem] leading-none tracking-tight">
				{t('all')}
			</span>
		</Link>
	)
}

/** Нижняя лента обложки: избранные проекты листаются стрелками или свайпом. */
export function SelectedProjects() {
	const t = useTranslations('hero.selected')

	return (
		<div className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 border-band-border border-t px-4 py-6 sm:px-8 lg:grid-cols-[11rem_minmax(0,1fr)_auto] lg:px-10">
			<h2
				data-m="hero-meta"
				className="label-mono flex items-center gap-4 text-[0.75rem] leading-relaxed"
			>
				<span className="max-w-[12ch]">{t('title')}</span>
				<span
					aria-hidden="true"
					className="hidden h-px w-10 bg-band-border lg:block"
				/>
			</h2>
			<ul
				id={TRACK_ID}
				className={cn(
					'col-span-2 row-start-2 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]',
					'lg:col-span-1 lg:col-start-2 lg:row-start-1'
				)}
			>
				{SELECTED.map(slug => (
					<li
						key={slug}
						data-m="hero-card"
						className="w-[85%] shrink-0 snap-start sm:w-[22rem] lg:w-[min(24rem,calc(50%-0.5rem))]"
					>
						<ProjectCard slug={slug} />
					</li>
				))}
				<li
					data-m="hero-card"
					className="w-[85%] shrink-0 snap-start sm:w-[22rem] lg:w-[min(24rem,calc(50%-0.5rem))]"
				>
					<AllProjectsCard />
				</li>
			</ul>
			<CarouselControls
				trackId={TRACK_ID}
				count={SELECTED.length + 1}
				prevLabel={t('prev')}
				nextLabel={t('next')}
			/>
		</div>
	)
}
