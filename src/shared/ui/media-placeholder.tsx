import { cn } from '@/shared/lib/cn'

/**
 * Место под реальный снимок или скриншот. Подпись говорит, что здесь будет,
 * чтобы заглушка не выглядела готовым контентом.
 */
export function MediaPlaceholder({
	label,
	className
}: {
	label: string
	className?: string
}) {
	return (
		<div
			role="img"
			aria-label={label}
			className={cn(
				'hatch grid place-items-center p-6 text-center text-fg',
				className
			)}
		>
			<span
				aria-hidden="true"
				className="label-mono max-w-[28ch] leading-relaxed"
			>
				[{label}]
			</span>
		</div>
	)
}
