import type { ReactNode } from 'react'

/**
 * Теги строк для t.rich: <l> и <soft> задают переносы крупных заголовков
 * из словаря, чтобы строки ломались одинаково на всех языках.
 */
export function maskLineTags() {
	return {
		l: (chunks: ReactNode) => (
			<span className="r-line">
				<span>{chunks}</span>
			</span>
		),
		soft: (chunks: ReactNode) => (
			<span className="r-soft">
				<span>{chunks}</span>
			</span>
		)
	}
}
