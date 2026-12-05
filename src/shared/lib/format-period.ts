/** Месяц в виде `YYYY-MM`. */
export type Period = { start: string; end: string | null }

const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/

function formatMonth(value: string) {
	const match = MONTH.exec(value)
	if (!match) throw new Error(`Ожидался месяц YYYY-MM, получено: ${value}`)
	return `${match[2]}.${match[1]}`
}

/** Период в технической записи `08.2026 — 11.2026`; без конца — `08.2026 — now`. */
export function formatPeriod({ start, end }: Period, present = 'now') {
	return `${formatMonth(start)} — ${end ? formatMonth(end) : present}`
}
