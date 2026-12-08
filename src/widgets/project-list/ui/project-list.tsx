import { useTranslations } from 'next-intl'
import { type Work, works } from '@/entities/project/model/works'
import { ProjectLink } from '@/entities/project/ui/project-link'
import { ProjectVisual } from '@/entities/project/ui/project-visual'

const TITLE =
	'display-type text-[clamp(2.25rem,4vw,3rem)] leading-[0.9] after:absolute after:inset-0'

/** Подпись-тип ссылки: посетитель заранее знает, куда ведёт клик. */
function kindKey(work: Work) {
	if (work.caseSlug) return 'kindCase'
	return work.url ? 'kindSite' : 'kindNone'
}

/** Все проекты из резюме: кадр, тип ссылки, название, что это и что сделано. */
export function ProjectList() {
	const t = useTranslations('work')

	return (
		// Повёрнутые полосы-копии сцены раздувают ширину страницы; запас — под контур фокуса карточки.
		<ul
			data-scene="catalog"
			className="grid overflow-x-clip [overflow-clip-margin:0.5rem] gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-10 xl:grid-cols-3"
		>
			{works.map((work, index) => (
				<li
					key={work.slug}
					data-m="catalog-card"
					className="group relative flex flex-col focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-4"
				>
					<div
						data-m="catalog-sheet"
						className="overflow-hidden border border-border text-fg-muted"
					>
						<div className="transition-transform duration-(--dur-editorial) ease-(--ease-fluid) group-hover:scale-[1.03]">
							<ProjectVisual
								slug={work.slug}
								sizes="(min-width: 80rem) 30vw, (min-width: 48rem) 45vw, 92vw"
							/>
						</div>
					</div>
					<div className="label-mono mt-5 flex items-center justify-between gap-4 text-fg-muted">
						<span>{String(index + 1).padStart(2, '0')}</span>
						<span className="border border-current px-2 py-1">
							{t(kindKey(work))}
						</span>
					</div>
					<h2 className="mt-4">
						{/* Без стрелок: куда ведёт ссылка, уже сказано пометкой над названием. */}
						<ProjectLink
							work={work}
							arrow={false}
							className={TITLE}
						>
							{work.name}
						</ProjectLink>
					</h2>
					<p className="mt-3 font-medium text-[1.0625rem] leading-snug">
						{t(`items.${work.slug}.type`)}
					</p>
					<p className="mt-2 max-w-[52ch] text-base leading-snug text-fg-muted">
						{t(`items.${work.slug}.note`)}
					</p>
					{work.url && !work.caseSlug ? (
						<p className="mt-3 font-mono text-[0.8125rem]">
							{new URL(work.url).host}
						</p>
					) : null}
				</li>
			))}
		</ul>
	)
}
