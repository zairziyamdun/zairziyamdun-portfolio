import { useTranslations } from 'next-intl'
import { cn } from '@/shared/lib/cn'
import { CORE, stack } from '../model/stack'

const pad = (value: number) => String(value).padStart(2, '0')

// Ячейки делят линии: сдвиг на 1px схлопывает соседние рамки в одну.
const CELL =
	'relative -mt-px -ml-px flex min-h-22 flex-col justify-between gap-4 border p-3 lg:min-h-26 lg:p-4'

/**
 * Стек — срез системы по слоям: интерфейс над сервером, сервер над данными,
 * инструменты под всем. Основной стек залит crimson, остальное — сеткой модулей.
 */
export function StackLayers() {
	const t = useTranslations('experience.stack')

	return (
		<div className="mt-16 lg:mt-20">
			<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
				<h3 className="display-type text-[clamp(2.5rem,5vw,3.5rem)]">
					{t('title')}
				</h3>
				<p className="label-mono flex items-center gap-2.5 text-band-muted">
					<span
						aria-hidden="true"
						className="size-3 bg-crimson"
					/>
					{t('core')}
				</p>
			</div>

			<ol className="mt-6">
				{stack.map(({ key, items }, layer) => (
					<li
						key={key}
						data-m="stack-layer"
						className="relative grid gap-6 py-6 lg:grid-cols-12 lg:gap-10 lg:py-8"
					>
						<span
							aria-hidden="true"
							data-m="stack-rule"
							className="absolute inset-x-0 top-0 h-px origin-left bg-band-muted"
						/>
						<div className="flex items-end gap-5 lg:col-span-4 lg:flex-col lg:items-start lg:justify-between">
							<span
								aria-hidden="true"
								className="display-type block overflow-hidden text-[clamp(4rem,9vw,7.5rem)] leading-[0.8]"
							>
								<span
									data-m="stack-index"
									className="block"
								>
									{pad(layer + 1)}
								</span>
							</span>
							<p
								data-m="stack-meta"
								className="label-mono pb-1 text-band-accent"
							>
								{t(key)}
							</p>
						</div>
						<ul className="grid grid-cols-2 pt-px pl-px sm:grid-cols-3 lg:col-span-8">
							{items.map((item, index) => {
								const core = CORE.has(item)
								return (
									<li
										key={item}
										data-m="stack-cell"
										className={cn(
											CELL,
											core
												? 'border-band-border bg-crimson text-crimson-fg'
												: 'border-band-border'
										)}
									>
										<span
											aria-hidden="true"
											className={cn(
												'label-mono',
												core ? 'text-crimson-fg' : 'text-band-muted'
											)}
										>
											{pad(layer + 1)}.{pad(index + 1)}
										</span>
										<span className="font-medium text-[1.0625rem] leading-tight lg:text-[1.25rem]">
											{item}
										</span>
										{core ? <span className="sr-only">{t('core')}</span> : null}
									</li>
								)
							})}
						</ul>
					</li>
				))}
			</ol>
		</div>
	)
}
