import { cn } from '@/shared/lib/cn'

type Variant = 'solid' | 'outline' | 'inverse'

const VARIANTS: Record<Variant, string> = {
	solid: 'bg-fg text-bg hover:bg-accent hover:text-accent-fg',
	outline: 'border border-current hover:bg-fg hover:text-bg',
	inverse: 'bg-band-fg text-band hover:bg-crimson hover:text-crimson-fg'
}

/** Классы прямоугольной кнопки-ссылки: моно-подпись и высота под палец. */
export function actionClass(variant: Variant = 'solid', className?: string) {
	return cn(
		'label-mono inline-flex h-13 items-center justify-center gap-3 px-6 transition-colors duration-(--dur-fast)',
		VARIANTS[variant],
		className
	)
}
