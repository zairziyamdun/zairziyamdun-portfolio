export type CopyState = 'idle' | 'copied' | 'failed'

/** Ключ подписи кнопки для каждого состояния копирования. */
export function copyLabelKey(state: CopyState) {
	if (state === 'copied') return 'copied'
	if (state === 'failed') return 'copyFailed'
	return 'copy'
}
