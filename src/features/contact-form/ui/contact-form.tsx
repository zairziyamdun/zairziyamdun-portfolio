'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useActionState, useRef } from 'react'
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

	return (
		<form
			action={action}
			onFocus={markStart}
			onInput={trackFill}
			noValidate
			aria-label={t('title')}
			aria-busy={pending}
			className={cn(
				'relative flex flex-col bg-crimson-fg text-band [&_:focus-visible]:outline-crimson',
				className
			)}
		>
			<div className="label-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-band/15 border-b px-5 py-3.5 sm:px-7">
				<span>{t('title')}</span>
				<span className="text-band/70">{t('via')}</span>
			</div>
			<div className="grid flex-1 sm:grid-cols-2 sm:grid-rows-[auto_1fr]">
				<FormField
					id="contact-name"
					index={1}
					name={FIELDS.name}
					label={t('name')}
					autoComplete="name"
					maxLength={LIMITS.name.max}
					defaultValue={values?.name}
					error={errorOf('name')}
					className="border-band/15 border-b sm:border-r"
				/>
				<FormField
					id="contact-reply"
					index={2}
					name={FIELDS.reply}
					label={t('reply')}
					hint={t('replyHint')}
					autoComplete="email"
					maxLength={LIMITS.reply.max}
					defaultValue={values?.reply}
					error={errorOf('reply')}
					className="border-band/15 border-b"
				/>
				<FormField
					id="contact-message"
					index={3}
					name={FIELDS.message}
					label={t('message')}
					maxLength={LIMITS.message.max}
					defaultValue={values?.message}
					error={errorOf('message')}
					multiline
					className="sm:col-span-2"
				/>
			</div>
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
			<div className="flex flex-col border-band/15 border-t sm:flex-row">
				<output
					aria-live="polite"
					className={cn(
						'flex flex-1 items-center px-5 py-4 text-[0.9375rem] sm:px-7',
						state.status === 'idle' ? 'text-band/70' : 'font-medium'
					)}
				>
					{state.status === 'sent' ? t('sent') : null}
					{state.status === 'failed'
						? t.rich('failed', {
								email: () => (
									<a
										href={`mailto:${site.email}`}
										className="underline underline-offset-4"
									>
										{site.email}
									</a>
								)
							})
						: null}
					{state.status === 'idle' || state.status === 'invalid'
						? t('note')
						: null}
				</output>
				<button
					type="submit"
					disabled={pending}
					className="mx-5 mb-5 flex h-14 items-center justify-between gap-6 bg-crimson px-7 font-semibold text-[0.9375rem] text-crimson-fg uppercase tracking-wide transition-[background-color,color] duration-(--dur-fast) hover:bg-band hover:text-band-fg active:bg-band disabled:cursor-progress disabled:bg-band sm:m-0 sm:h-auto sm:min-h-18 sm:min-w-64 sm:px-9"
				>
					{pending ? t('sending') : t('submit')}
					<span aria-hidden="true">↗</span>
				</button>
			</div>
		</form>
	)
}
