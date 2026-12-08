'use client'

import { useTranslations } from 'next-intl'
import { type SectionKey, sectionPages, sections } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { useActiveSection } from '../model/use-active-section'

type Layout = 'row' | 'column'

/** Разделы главной: строкой в шапке, крупным столбцом в мобильном меню. */
export function SectionNav({
	layout = 'column',
	exclude = [],
	onNavigate
}: {
	layout?: Layout
	exclude?: readonly SectionKey[]
	onNavigate?: () => void
}) {
	const t = useTranslations('nav')
	const active = useActiveSection()

	return (
		<ul className={cn(layout === 'row' ? 'flex gap-6 xl:gap-10' : 'grid')}>
			{sections
				.filter(key => !exclude.includes(key))
				.map((key, index) => (
					<li key={key}>
						<Link
							href={sectionPages[key] ?? { pathname: '/', hash: key }}
							onClick={onNavigate}
							aria-current={active === key ? 'location' : undefined}
							className={cn(
								'relative flex items-center gap-3 transition-colors duration-(--dur-fast)',
								layout === 'row'
									? 'h-11 whitespace-nowrap text-[0.8125rem] font-medium uppercase tracking-wide text-fg hover:text-accent after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-(--dur-standard) after:ease-(--ease-sharp) aria-[current]:after:scale-x-100'
									: 'display-type items-baseline border-border border-b py-3 text-[clamp(2.75rem,13vw,4.5rem)] hover:text-accent aria-[current]:text-accent'
							)}
						>
							{layout === 'column' ? (
								<span
									aria-hidden="true"
									className="label-mono w-6 text-accent"
								>
									{String(index + 1).padStart(2, '0')}
								</span>
							) : null}
							{t(key)}
						</Link>
					</li>
				))}
		</ul>
	)
}
