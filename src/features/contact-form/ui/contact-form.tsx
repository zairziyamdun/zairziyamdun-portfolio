'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useActionState, useRef, useState } from 'react'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { sendContact } from '../api/send-contact'
import {
	type ContactState,
	FIELDS,
	type Field,
	initialContactState,
	LIMITS
} from '../model/contact-message'
import { FormField } from './form-field'
import { SentNote } from './sent-note'

function valuesOf(state: ContactState) {
	return state.status === 'invalid' || state.status === 'failed'
		? state.values
		: undefined
}

/**
 * Форма связи: сообщение уходит владельцу в Telegram через серверную функцию.
 * Работает и без JS — тогда форма отправляется обычным POST.
 */
export function ContactForm({ className }: { className?: string }) {
	// Новый ключ — новая форма с чистым состоянием действия после «Написать ещё».
	const [attempt, setAttempt] = useState(0)
	return (
		<ContactFormBody
			key={attempt}
			className={className}
			onAgain={() => setAttempt(n => n + 1)}
		/>
	)
}

function ContactFormBody({
	className,
	onAgain
}: {
	className?: string
	onAgain: () => void
}) {
	const t = useTranslations('contactForm')
	const locale = useLocale()
	const [state, action, pending] = useActionState(
		sendContact.bind(null, locale),
		initialContactState
	)
	const startedAt = useRef(0)
	const fillMs = useRef<HTMLInputElement>(null)
	const values = valuesOf(state)

	// Отсчёт — с первого касания формы, а не с рендера: страница пререндерится заранее.
	function markStart() {
		if (!startedAt.current) startedAt.current = Date.now()
	}

	function trackFill() {
		if (fillMs.current && startedAt.current) {
			fillMs.current.value = String(Date.now() - startedAt.current)
		}
	}

	function errorOf(field: Field) {
		if (state.status !== 'invalid') return undefined
		const error = state.errors[field]
		return error ? t(`errors.${error}`, LIMITS[field]) : undefined
	}

	if (state.status === 'sent') {
		return (
			<div className={className}>
				<SentNote onAgain={onAgain} />
			</div>
		)
	}

	return (
		<form
			action={action}
			onFocus={markStart}
			onInput={trackFill}
			noValidate
			aria-label={t('title')}
			aria-busy={pending}
			className={cn('relative flex flex-col gap-8', className)}
		>
			<div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
				<FormField
					id="contact-name"
					index={1}
					name={FIELDS.name}
					label={t('name')}
					placeholder={t('namePlaceholder')}
					autoComplete="name"
					maxLength={LIMITS.name.max}
					defaultValue={values?.name}
					error={errorOf('name')}
				/>
				<FormField
					id="contact-reply"
					index={2}
					name={FIELDS.reply}
					label={t('reply')}
					placeholder={t('replyPlaceholder')}
					autoComplete="email"
					maxLength={LIMITS.reply.max}
					defaultValue={values?.reply}
					error={errorOf('reply')}
				/>
			</div>
			<FormField
				id="contact-message"
				index={3}
				name={FIELDS.message}
				label={t('message')}
				placeholder={t('messagePlaceholder')}
				maxLength={LIMITS.message.max}
				defaultValue={values?.message}
				error={errorOf('message')}
				multiline
				className="flex-1"
			/>
			{/* Ловушка для ботов: скрыта от людей и от скринридеров. */}
			<div
				aria-hidden="true"
				className="absolute -left-[625rem] h-px w-px overflow-hidden"
			>
				<label>
					{t('honeypot')}
					<input
						type="text"
						name={FIELDS.honeypot}
						tabIndex={-1}
						autoComplete="off"
					/>
				</label>
			</div>
			<input
				ref={fillMs}
				type="hidden"
				name={FIELDS.fillMs}
			/>
			<div className="grid">
				<button
					type="submit"
					disabled={pending}
					className="group flex h-15 w-full items-center justify-between gap-10 bg-crimson px-7 font-semibold text-[0.8125rem] text-crimson-fg uppercase tracking-[0.22em] transition-[background-color,scale] duration-(--dur-fast) hover:bg-band active:scale-[0.98] disabled:cursor-progress disabled:bg-band"
				>
					{pending ? t('sending') : t('submit')}
					<span
						aria-hidden="true"
						className="text-[1.125rem] transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-x-1"
					>
						→
					</span>
				</button>
				<output
					aria-live="polite"
					className="mt-4 font-medium text-[0.9375rem] empty:mt-0"
				>
					{state.status === 'failed'
						? t.rich('failed', {
								email: () => (
									<a
										href={`mailto:${site.email}`}
										className="text-accent underline underline-offset-4"
									>
										{site.email}
									</a>
								)
							})
						: null}
				</output>
			</div>
		</form>
	)
}
