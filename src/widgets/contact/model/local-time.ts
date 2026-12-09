/** Казахстан с 2024 года живёт по UTC+5 без перевода часов; базы часовых поясов в браузерах могут отставать. */
const OFFSET_HOURS = 5

/** Время в Алматы в формате ЧЧ:ММ — считается от UTC, а не от пояса посетителя. */
export function almatyTime(date: Date) {
	const minutes =
		(date.getUTCHours() * 60 + date.getUTCMinutes() + OFFSET_HOURS * 60) %
		(24 * 60)
	const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
	const mm = String(minutes % 60).padStart(2, '0')
	return `${hh}:${mm}`
}
