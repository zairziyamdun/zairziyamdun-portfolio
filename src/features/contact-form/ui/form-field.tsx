'use client'

import { type ReactNode, useState } from 'react'
import { cn } from '@/shared/lib/cn'

// Рамка — fg-muted: у поля должна быть граница с контрастом ≥ 3:1 (WCAG 1.4.11).
const CONTROL =
	'w-full border border-fg-muted bg-transparent px-4 text-[1rem] text-fg transition-colors duration-(--dur-fast) placeholder:text-fg-muted hover:border-fg focus:border-fg focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 aria-invalid:border-accent'

/**
 * Графа формы: номер и подпись, ввод в рамке, у длинного поля — счётчик
 * символов. Ошибка связана с полем для скринридера.
 */
export function FormField({
	id,
	index,
	name,
	label,
	placeholder,
	error,
	defaultValue = '',
	maxLength,
	autoComplete,
	multiline = false,
	className
}: {
	id: string
	index: number
	name: string
	label: string
	placeholder?: string
	error?: ReactNode
	defaultValue?: string
	maxLength: number
	autoComplete?: string
	multiline?: boolean
	className?: string
}) {
	const [length, setLength] = useState(defaultValue.length)
	const errorId = error ? `${id}-error` : undefined
	const control = {
		id,
		name,
		placeholder,
		defaultValue,
		maxLength,
		autoComplete,
		required: true,
		'aria-invalid': error ? true : undefined,
		'aria-describedby': errorId
	}

	return (
		<div className={cn('group/field flex flex-col gap-3', className)}>
			<div className="flex items-baseline justify-between gap-4">
				<label
					htmlFor={id}
					className="flex items-baseline gap-3 font-semibold text-[0.75rem] uppercase tracking-[0.16em]"
				>
					<span className="label-mono font-normal text-fg-muted transition-colors duration-(--dur-fast) group-focus-within/field:text-accent">
						{String(index).padStart(2, '0')}
					</span>
					{label}
				</label>
				{multiline ? (
					<span
						aria-hidden="true"
						className="label-mono text-fg-muted tabular-nums"
					>
						{length} / {maxLength}
					</span>
				) : null}
			</div>
			{multiline ? (
				<textarea
					rows={6}
					{...control}
					onInput={event => setLength(event.currentTarget.value.length)}
					className={cn(
						CONTROL,
						'min-h-44 flex-1 resize-y py-3.5 leading-relaxed'
					)}
				/>
			) : (
				<input
					type="text"
					{...control}
					className={cn(CONTROL, 'h-13')}
				/>
			)}
			{error ? (
				<p
					id={errorId}
					className="font-medium text-[0.875rem] text-accent"
				>
					{error}
				</p>
			) : null}
		</div>
	)
}
