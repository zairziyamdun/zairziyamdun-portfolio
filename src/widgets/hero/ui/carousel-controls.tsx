'use client'

import { useEffect, useState } from 'react'
import { ArrowIcon } from '@/shared/ui/icons'
import { padIndex, slideIndex } from '../model/carousel'

const buttonClass =
	'grid size-11 place-items-center border border-band-border transition-colors duration-(--dur-fast) hover:border-band-fg hover:bg-band-fg hover:text-band disabled:pointer-events-none disabled:opacity-40'

/** Ширина карточки вместе с зазором — шаг прокрутки ленты. */
function stepOf(track: HTMLElement) {
	const [first, second] = track.children
	if (!first) return 0
	if (!second) return first.getBoundingClientRect().width
	return (
		second.getBoundingClientRect().left - first.getBoundingClientRect().left
	)
}

/** Стрелки и счётчик ленты; плавная прокрутка — только при включённом движении. */
export function CarouselControls({
	trackId,
	count,
	prevLabel,
	nextLabel
}: {
	trackId: string
	count: number
	prevLabel: string
	nextLabel: string
}) {
	const [index, setIndex] = useState(0)
	const [atEnd, setAtEnd] = useState(false)

	// Подписка на прокрутку ленты: счётчик следует и за свайпом, и за стрелками.
	useEffect(() => {
		const track = document.getElementById(trackId)
		if (!track) return
		const sync = () => {
			setIndex(slideIndex(track.scrollLeft, stepOf(track), count))
			setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1)
		}
		sync()
		track.addEventListener('scroll', sync, { passive: true })
		window.addEventListener('resize', sync)
		return () => {
			track.removeEventListener('scroll', sync)
			window.removeEventListener('resize', sync)
		}
	}, [trackId, count])

	const scroll = (direction: 1 | -1) => {
		const track = document.getElementById(trackId)
		if (!track) return
		const smooth = document.documentElement.dataset.motion === 'on'
		track.scrollBy({
			left: direction * stepOf(track),
			behavior: smooth ? 'smooth' : 'auto'
		})
	}

	return (
		<div
			data-m="hero-meta"
			className="flex items-center gap-4 justify-self-end"
		>
			<p
				aria-hidden="true"
				className="label-mono text-[0.75rem] text-band-muted"
			>
				<span className="text-band-fg">{padIndex(index + 1)}</span>
				{' / '}
				{padIndex(count)}
			</p>
			<div className="flex gap-2">
				<button
					type="button"
					aria-label={prevLabel}
					aria-controls={trackId}
					disabled={index === 0}
					onClick={() => scroll(-1)}
					className={buttonClass}
				>
					<ArrowIcon className="rotate-180" />
				</button>
				<button
					type="button"
					aria-label={nextLabel}
					aria-controls={trackId}
					disabled={atEnd}
					onClick={() => scroll(1)}
					className={buttonClass}
				>
					<ArrowIcon />
				</button>
			</div>
		</div>
	)
}
