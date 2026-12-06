import Image from 'next/image'
import { useMessages } from 'next-intl'
import { cn } from '@/shared/lib/cn'
import { Schematic } from '@/shared/ui/schematic'
import { findWork, type WorkSlug } from '../model/works'

/**
 * Кадр проекта: скриншот продукта, если он есть, иначе линейная схема.
 * Оба варианта в пропорции 4:3, поэтому сетка и общий элемент перехода
 * между главной и кейсом не зависят от того, что внутри.
 */
export function ProjectVisual({
	slug,
	sizes,
	accent,
	className
}: {
	slug: WorkSlug
	sizes: string
	accent?: string
	className?: string
}) {
	const figures: Partial<Record<WorkSlug, string>> = useMessages().work.figures
	const work = findWork(slug)

	if (!work.media)
		return (
			<Schematic
				kind={work.schematic ?? 'catalog'}
				accent={accent}
			/>
		)

	return (
		<span
			className={cn('relative block aspect-[4/3] overflow-hidden', className)}
		>
			<Image
				src={work.media}
				alt={figures[slug] ?? ''}
				fill
				sizes={sizes}
				className="object-cover object-top"
			/>
		</span>
	)
}
