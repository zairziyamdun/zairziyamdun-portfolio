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
				'relative grid gap-6 [&_:focus-visible]:outline-crimson-fg',
				className
			)}
		>
			<FormField
				id="contact-name"
				name={FIELDS.name}
				label={t('name')}
				autoComplete="name"
				maxLength={LIMITS.name.max}
				defaultValue={values?.name}
				error={errorOf('name')}
			/>
			<FormField
				id="contact-reply"
				name={FIELDS.reply}
				label={t('reply')}
				hint={t('replyHint')}
				autoComplete="email"
				maxLength={LIMITS.reply.max}
				defaultValue={values?.reply}
				error={errorOf('reply')}
			/>
			<FormField
				id="contact-message"
				name={FIELDS.message}
				label={t('message')}
				maxLength={LIMITS.message.max}
				defaultValue={values?.message}
				error={errorOf('message')}
				multiline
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
			<div className="flex flex-wrap items-center gap-x-6 gap-y-3">
				<button
					type="submit"
					disabled={pending}
					className="group flex h-13 items-center gap-4 bg-crimson-fg px-6 font-medium text-[0.875rem] text-crimson uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-band hover:text-band-fg active:scale-[0.97] disabled:cursor-progress disabled:opacity-80"
				>
					{pending ? t('sending') : t('submit')}
					<span aria-hidden="true">↗</span>
				</button>
				<output
					aria-live="polite"
					className="font-medium text-[0.9375rem]"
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
				</output>
			</div>
		</form>
	)
}
