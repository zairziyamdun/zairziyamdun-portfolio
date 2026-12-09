'use server'

import { hasLocale } from 'next-intl'
import { routing } from '@/shared/i18n/routing'
import {
	type ContactState,
	formatTelegramMessage,
	isLikelySpam,
	validateContact
} from '../model/contact-message'
import { sendToTelegram } from './send-to-telegram'

/** Серверная функция формы: проверка, фильтр ботов, отправка в Telegram. */
export async function sendContact(
	locale: string,
	_prev: ContactState,
	data: FormData
): Promise<ContactState> {
	// Сначала поля: человек, нажавший «Отправить» сразу, должен увидеть ошибки, а не ложный успех.
	const result = validateContact(data)
	if (!result.ok) {
		return { status: 'invalid', errors: result.errors, values: result.value }
	}
	// Боту отвечаем успехом, чтобы он не подбирал обход.
	if (isLikelySpam(data)) return { status: 'sent' }

	const safeLocale = hasLocale(routing.locales, locale)
		? locale
		: routing.defaultLocale
	const sent = await sendToTelegram(
		formatTelegramMessage(result.value, safeLocale)
	)
	return sent ? { status: 'sent' } : { status: 'failed', values: result.value }
}
