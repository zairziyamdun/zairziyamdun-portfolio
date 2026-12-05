import { findProject } from './projects'

/**
 * Путь вида `/<локаль>/projects/<slug>` с несуществующим кейсом. С
 * `cacheComponents` оболочка страницы уходит со статусом 200 раньше, чем
 * сработает `notFound()`, поэтому такие пути отсекаются ещё в proxy.
 */
export function isUnknownCasePath(pathname: string) {
	const segments = pathname.split('/').filter(Boolean)
	if (segments.length !== 3 || segments[1] !== 'projects') return false
	try {
		return !findProject(decodeURIComponent(segments[2]))
	} catch {
		// Битая percent-последовательность — такого кейса точно нет.
		return true
	}
}
