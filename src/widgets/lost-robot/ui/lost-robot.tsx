'use client'

import { useTranslations } from 'next-intl'
import { type AnimationEvent, useEffect, useId, useRef, useState } from 'react'
import { gazeOffset } from '../model/gaze'
import { RobotFigure } from './robot-figure'
import './lost-robot.css'

const isMotionOn = () => document.documentElement.dataset.motion === 'on'

/**
 * Робот на 404 — небольшая шутка, а не содержимое, поэтому скрыт от
 * скринридеров; анимация целиком на CSS, а скрипт только ведёт взгляд за
 * курсором и запускает кружение по клику.
 */
export function LostRobot() {
	const t = useTranslations('notFound')
	const clipId = useId()
	const svgRef = useRef<SVGSVGElement>(null)
	const [dizzy, setDizzy] = useState(false)

	useEffect(() => {
		const svg = svgRef.current
		if (!svg || !window.matchMedia('(pointer: fine)').matches) return

		let frame = 0
		const onMove = (event: PointerEvent) => {
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() => {
				const { x, y } = isMotionOn()
					? gazeOffset(
							{ x: event.clientX, y: event.clientY },
							svg.getBoundingClientRect(),
							{ width: window.innerWidth, height: window.innerHeight }
						)
					: { x: 0, y: 0 }
				svg.style.setProperty('--look-x', `${x}px`)
				svg.style.setProperty('--look-y', `${y}px`)
			})
		}

		window.addEventListener('pointermove', onMove)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('pointermove', onMove)
		}
	}, [])

	const onAnimationEnd = (event: AnimationEvent<SVGSVGElement>) => {
		if (event.animationName === 'robot-spin') setDizzy(false)
	}

	return (
		<div className="grid w-full max-w-[26rem] justify-items-center gap-4">
			<svg
				ref={svgRef}
				aria-hidden="true"
				data-robot=""
				data-dizzy={dizzy ? '' : undefined}
				viewBox="0 0 240 256"
				className="robot w-full overflow-visible"
				onClick={() => {
					if (isMotionOn()) setDizzy(true)
				}}
				onAnimationEnd={onAnimationEnd}
			>
				<RobotFigure clipId={clipId} />
			</svg>
			<p className="robot-hint label-mono text-fg-muted">{t('robotHint')}</p>
		</div>
	)
}
