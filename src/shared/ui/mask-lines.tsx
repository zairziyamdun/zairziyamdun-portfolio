import type { ReactNode } from 'react'

/**
 * Теги строк для t.rich: <l> — строка в маске, выходит из-под неё точно;
 * <soft> — строка без маски, «гибкая» часть фраз собирается из разлёта.
 * Хореографию задаёт сцена GSAP, здесь — только разметка.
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
