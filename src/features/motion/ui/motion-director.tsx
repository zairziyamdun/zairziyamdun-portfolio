'use client'

import dynamic from 'next/dynamic'
import { useHtmlFlag } from '@/shared/lib/use-html-flag'

// GSAP — отдельный чанк: в Essential и при уменьшении движения он не скачивается.
const MotionScenes = dynamic(
	() => import('./motion-scenes').then(module => module.MotionScenes),
	{ ssr: false }
)

/**
 * Режиссёр движения главной: сцены живут, пока на <html> стоит
 * data-motion="on". Переключение режима работает без перезагрузки —
 * выключение размонтирует сцены и возвращает разметку в исходный вид.
 */
export function MotionDirector() {
	const motion = useHtmlFlag('motion')
	return motion ? <MotionScenes /> : null
}
