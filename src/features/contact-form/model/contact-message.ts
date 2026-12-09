/** Поля формы; `website` — ловушка для ботов, человек её не видит. */
export const FIELDS = {
	name: 'name',
	reply: 'reply',
	message: 'message',
	honeypot: 'website',
	fillMs: 'fillMs'
} as const

/** Telegram режет сообщение на 4096 символах — лимиты оставляют место подписям. */
export const LIMITS = {
	name: { min: 1, max: 100 },
	reply: { min: 3, max: 200 },
	message: { min: 10, max: 3500 }
} as const

/** Быстрее человек форму не заполнит; так отсекаются боты с JS. */
export const MIN_FILL_MS = 3000

export type Field = keyof typeof LIMITS

export type FieldError = 'required' | 'tooShort' | 'tooLong'

export type ContactMessage = Record<Field, string>

export type FieldErrors = Partial<Record<Field, FieldError>>

/** При ошибке введённое возвращается: React после действия сбрасывает форму к значениям по умолчанию. */
export type ContactState =
	| { status: 'idle' }
	| { status: 'invalid'; errors: FieldErrors; values: ContactMessage }
	| { status: 'sent' }
	| { status: 'failed'; values: ContactMessage }

export const initialContactState: ContactState = { status: 'idle' }

function text(data: FormData, key: string) {
	const value = data.get(key)
	return typeof value === 'string' ? value.trim() : ''
}

function checkLength(value: string, field: Field): FieldError | undefined {
	if (!value) return 'required'
	if (value.length < LIMITS[field].min) return 'tooShort'
	if (value.length > LIMITS[field].max) return 'tooLong'
	return undefined
}

/** Проверяет поля формы; без ошибок возвращает очищенное сообщение. */
export function validateContact(
	data: FormData
):
	| { ok: true; value: ContactMessage }
	| { ok: false; errors: FieldErrors; value: ContactMessage } {
	const value: ContactMessage = {
		name: text(data, FIELDS.name),
		reply: text(data, FIELDS.reply),
		message: text(data, FIELDS.message)
	}
	const errors: FieldErrors = {}
	for (const field of Object.keys(LIMITS) as Field[]) {
		const error = checkLength(value[field], field)
		if (error) errors[field] = error
	}
	return Object.keys(errors).length
		? { ok: false, errors, value }
		: { ok: true, value }
}

/**
 * Похоже на бота: заполнена ловушка или форму заполнили слишком быстро.
 * Длительность считает браузер — часы посетителя и сервера могут расходиться.
 * Без JS длительности нет — такую отправку пропускаем, ловушка всё равно стоит.
 */
export function isLikelySpam(data: FormData) {
	if (text(data, FIELDS.honeypot)) return true
	const fillMs = text(data, FIELDS.fillMs)
	if (!fillMs) return false
	return Number(fillMs) < MIN_FILL_MS
}

/** Текст уведомления владельцу; уходит без parse_mode, поэтому ввод не экранируется. */
export function formatTelegramMessage(
	{ name, reply, message }: ContactMessage,
	locale: string
) {
	return [
		`Заявка с сайта (${locale})`,
		'',
		`Имя: ${name}`,
		`Ответить: ${reply}`,
		'',
		message
	].join('\n')
}
