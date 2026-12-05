import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

/** Моно-подпись над заголовком: номер раздела и его тема. */
export function SectionLabel({
	index,
	className,
	accentClassName = 'text-accent',
	children
}: {
	index?: number
	className?: string
	/** На тёмной полосе номеру нужен светлый акцент — `text-band-accent`. */
	accentClassName?: string
	children: ReactNode
}) {
	return (
		<span className={cn('label-mono flex items-center gap-3', className)}>
			{index === undefined ? null : (
				<span className={accentClassName}>
					{String(index).padStart(2, '0')}
				</span>
			)}
			{children}
		</span>
	)
}
