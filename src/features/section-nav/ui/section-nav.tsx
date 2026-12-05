'use client'

import { useTranslations } from 'next-intl'
import { sections } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { useActiveSection } from '../model/use-active-section'

export function SectionNav({ onNavigate }: { onNavigate?: () => void }) {
	const t = useTranslations('nav')
	const active = useActiveSection()

	return (
		<ul className="grid gap-px">
			{sections.map((key, index) => (
				<li key={key}>
					<Link
						href={{ pathname: '/', hash: key }}
						onClick={onNavigate}
						aria-current={active === key ? 'location' : undefined}
						className="group relative flex h-9 items-center gap-3 rounded-sm px-3 text-sm text-fg-muted transition-colors duration-(--dur-fast) hover:bg-surface hover:text-fg aria-[current]:bg-surface aria-[current]:text-fg pointer-coarse:h-11"
					>
						<span
							aria-hidden="true"
							className="absolute inset-y-2 left-0 w-0.5 bg-signal opacity-0 transition-opacity duration-(--dur-fast) group-aria-[current]:opacity-100"
						/>
						<span
							aria-hidden="true"
							className="label-mono w-5 text-fg-muted"
						>
							{String(index + 1).padStart(2, '0')}
						</span>
						{t(key)}
					</Link>
				</li>
			))}
		</ul>
	)
}
