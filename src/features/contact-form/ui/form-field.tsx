import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

const CONTROL =
	'w-full resize-y border-crimson-fg/40 border-b bg-transparent py-3 text-[1.0625rem] text-crimson-fg transition-colors duration-(--dur-fast) hover:border-crimson-fg focus:border-crimson-fg aria-invalid:border-crimson-fg aria-invalid:border-b-2'

/** Поле формы на красной плоскости: подпись, подсказка и ошибка связаны с полем для скринридера. */
export function FormField({
	id,
	name,
	label,
	hint,
	error,
	defaultValue,
	maxLength,
	autoComplete,
	multiline = false
}: {
	id: string
	name: string
	label: string
	hint?: string
	error?: ReactNode
	defaultValue?: string
	maxLength: number
	autoComplete?: string
	multiline?: boolean
}) {
	const hintId = hint ? `${id}-hint` : undefined
	const errorId = error ? `${id}-error` : undefined
	const control = {
		id,
		name,
		defaultValue,
		maxLength,
		autoComplete,
		'aria-invalid': error ? true : undefined,
		'aria-describedby':
			[hintId, errorId].filter(Boolean).join(' ') || undefined,
		className: CONTROL
	}

	return (
		<div className="grid gap-1">
			<label
				htmlFor={id}
				className="label-mono"
			>
				{label}
			</label>
			{multiline ? (
				<textarea
					rows={4}
					{...control}
					className={cn(CONTROL, 'min-h-28')}
				/>
			) : (
				<input
					type="text"
					{...control}
				/>
			)}
			{hint ? (
				<p
					id={hintId}
					className="text-[0.8125rem]"
				>
					{hint}
				</p>
			) : null}
			{error ? (
				<p
					id={errorId}
					className="font-medium text-[0.875rem]"
				>
					<span aria-hidden="true">↳ </span>
					{error}
				</p>
			) : null}
		</div>
	)
}
