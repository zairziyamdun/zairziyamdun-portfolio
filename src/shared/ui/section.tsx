import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

type SectionProps = {
	id: string
	index: number
	title: string
	lead?: string
	className?: string
	children: ReactNode
}

/** Блок главной с якорем, технической нумерацией и заголовком. */
export function Section({
	id,
	index,
	title,
	lead,
	className,
	children
}: SectionProps) {
	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			className={cn(
				'scroll-mt-(--topbar-h) border-t border-border px-4 py-16 lg:px-10 lg:py-24',
				className
			)}
		>
			<header className="grid gap-3 lg:grid-cols-12 lg:gap-8">
				<p
					aria-hidden="true"
					className="label-mono pt-2 text-fg-muted lg:col-span-2"
				>
					{String(index).padStart(2, '0')}
				</p>
				<div className="lg:col-span-8">
					<h2
						id={`${id}-title`}
						className="text-3xl font-medium tracking-[-0.02em] text-balance sm:text-4xl"
					>
						{title}
					</h2>
					{lead ? (
						<p className="mt-4 max-w-[62ch] text-pretty text-fg-muted">
							{lead}
						</p>
					) : null}
				</div>
			</header>
			<div className="mt-10 lg:mt-14">{children}</div>
		</section>
	)
}
