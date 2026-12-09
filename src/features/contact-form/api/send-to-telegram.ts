const TIMEOUT_MS = 8000

/**
 * Отправляет текст в чат владельца через Bot API. Токен живёт только на
 * сервере: модуль импортирует лишь серверная функция.
 */
export async function sendToTelegram(text: string) {
	const token = process.env.TELEGRAM_BOT_TOKEN
	const chatId = process.env.TELEGRAM_CHAT_ID
	if (!token || !chatId) {
		console.error('[contact-form] Telegram env is not configured')
		return false
	}

	try {
		const response = await fetch(
			`https://api.telegram.org/bot${token}/sendMessage`,
			{
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({
					chat_id: chatId,
					text,
					link_preview_options: { is_disabled: true }
				}),
				signal: AbortSignal.timeout(TIMEOUT_MS)
			}
		)
		// В лог — только код ответа: текст заявки содержит личные данные.
		if (!response.ok) {
			console.error(`[contact-form] Telegram responded ${response.status}`)
		}
		return response.ok
	} catch {
		console.error('[contact-form] Telegram request failed')
		return false
	}
}
