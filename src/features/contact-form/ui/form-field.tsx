import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

const CONTROL = 'w-full bg-transparent text-band outline-none'

/**
 * Графа бланка: номер и подпись сверху, крупный ввод, подсказка и ошибка
 * связаны с полем для скринридера.
 */
export function FormField({
	id,
	index,
	name,
	label,
	hint,
	error,
	defaultValue,
	maxLength,
	autoComplete,
	multiline = false,
	className
}: {
	id: string
	index: number
	name: string
	label: string
	hint?: string
	error?: ReactNode
	defaultValue?: string
	maxLength: number
	autoComplete?: string
	multiline?: boolean
	className?: string
}) {
	// При ошибке подсказка уступает место сообщению об ошибке.
	const hintId = hint && !error ? `${id}-hint` : undefined
	const errorId = error ? `${id}-error` : undefined
	const control = {
		id,
		name,
		defaultValue,
		maxLength,
		autoComplete,
		'aria-invalid': error ? true : undefined,
		'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined
	}

	return (
		<div
			data-invalid={error ? true : undefined}
			className={cn(
				// Рамка фокуса и ошибки — у графы целиком: так бланк читается как одна форма.
				'flex flex-col gap-3 px-5 py-5 transition-colors duration-(--dur-fast) focus-within:bg-band/[0.04] focus-within:outline-2 focus-within:outline-crimson focus-within:-outline-offset-2 data-invalid:outline-2 data-invalid:outline-crimson data-invalid:-outline-offset-2 sm:px-7 sm:py-6',
				className
			)}
		>
			<label
				htmlFor={id}
				className="label-mono flex items-baseline gap-3 text-band/70"
			>
				<span className="text-crimson">{String(index).padStart(2, '0')}</span>
				{label}
			</label>
			{multiline ? (
				<textarea
					rows={5}
					{...control}
					className={cn(
						CONTROL,
						'ruled min-h-45 flex-1 resize-none text-[1.125rem]'
					)}
				/>
			) : (
				<input
					type="text"
					{...control}
					className={cn(
						CONTROL,
						'h-12 border-band/25 border-b font-medium text-[clamp(1.375rem,2.2vw,1.75rem)]'
					)}
				/>
			)}
			{hintId ? (
				<p
					id={hintId}
					className="text-[0.8125rem] text-band/70"
				>
					{hint}
				</p>
			) : null}
			{error ? (
				<p
					id={errorId}
					className="font-medium text-[0.875rem] text-crimson"
				>
					<span aria-hidden="true">↳ </span>
					{error}
				</p>
			) : null}
		</div>
	)
}
