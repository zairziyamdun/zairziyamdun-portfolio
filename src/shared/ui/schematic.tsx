import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export type SchematicKind = 'calendar' | 'dashboard' | 'catalog' | 'facade'

/*
 * Линейные схемы на месте отсутствующих скриншотов и фото: чертёж того, как
 * устроен модуль, в языке сайта. Линии рисуются сценой (pathLength = 1 даёт
 * общую длину для stroke-dashoffset), заливки раскрываются шторкой.
 */

const line = { pathLength: 1, 'data-a': 'draw' } as const
const fill = { 'data-a': 'fill' } as const

function Calendar({ accent }: { accent: string }) {
	const days = [0, 1, 2, 3, 4, 5, 6]
	const hours = [0, 1, 2, 3, 4, 5]
	return (
		<>
			<rect
				{...line}
				x="0.5"
				y="0.5"
				width="479"
				height="359"
			/>
			<line
				{...line}
				x1="0"
				y1="40"
				x2="480"
				y2="40"
			/>
			{days.map(day => (
				<line
					key={`d${day}`}
					{...line}
					x1={60 + day * 60}
					y1="0"
					x2={60 + day * 60}
					y2="360"
				/>
			))}
			{hours.map(hour => (
				<line
					key={`h${hour}`}
					{...line}
					x1="60"
					y1={90 + hour * 50}
					x2="480"
					y2={90 + hour * 50}
					strokeDasharray="2 6"
					opacity="0.5"
				/>
			))}
			<rect
				{...line}
				x="66"
				y="58"
				width="48"
				height="70"
			/>
			<rect
				{...line}
				x="186"
				y="108"
				width="48"
				height="44"
			/>
			<rect
				{...line}
				x="306"
				y="158"
				width="48"
				height="96"
			/>
			<rect
				{...line}
				x="366"
				y="64"
				width="48"
				height="40"
			/>
			{/* Событие в момент переноса: исходное место пунктиром, новое — залито. */}
			<rect
				{...line}
				x="126"
				y="208"
				width="48"
				height="62"
				strokeDasharray="4 4"
			/>
			<path
				{...line}
				d="M174 239 H 238"
				markerEnd="url(#schematic-arrow)"
			/>
			<rect
				{...fill}
				x="246"
				y="208"
				width="48"
				height="62"
				className={accent}
			/>
			{[0, 1, 2].map(row => (
				<line
					key={`s${row}`}
					{...line}
					x1="12"
					y1={70 + row * 24}
					x2="44"
					y2={70 + row * 24}
				/>
			))}
		</>
	)
}

function Dashboard({ accent }: { accent: string }) {
	const bars = [
		{ plan: 120, fact: 96 },
		{ plan: 150, fact: 164 },
		{ plan: 104, fact: 82 },
		{ plan: 176, fact: 150 }
	]
	return (
		<>
			<rect
				{...line}
				x="0.5"
				y="0.5"
				width="479"
				height="359"
			/>
			<line
				{...line}
				x1="220"
				y1="0"
				x2="220"
				y2="360"
			/>
			{/* Шкала индекса 0–100: полукруг и заполненный сектор до значения. */}
			<path
				{...line}
				d="M40 230 A 70 70 0 0 1 180 230"
			/>
			<path
				{...line}
				d="M56 230 A 54 54 0 0 1 164 230"
				opacity="0.5"
			/>
			<path
				{...fill}
				d="M40 230 A 70 70 0 0 1 152 174 L 141 187 A 54 54 0 0 0 56 230 Z"
				className={accent}
			/>
			<line
				{...line}
				x1="24"
				y1="260"
				x2="196"
				y2="260"
			/>
			{bars.map(({ plan, fact }, index) => (
				<g key={plan}>
					<rect
						{...line}
						x={252 + index * 54}
						y={300 - plan}
						width="18"
						height={plan}
					/>
					<rect
						{...fill}
						x={274 + index * 54}
						y={300 - fact}
						width="18"
						height={fact}
						className={accent}
					/>
				</g>
			))}
			<line
				{...line}
				x1="240"
				y1="300"
				x2="464"
				y2="300"
			/>
		</>
	)
}

function Catalog({ accent }: { accent: string }) {
	const cells = [0, 1, 2, 3, 4, 5]
	return (
		<>
			{cells.map(cell => {
				const x = 0.5 + (cell % 3) * 160
				const y = 0.5 + Math.floor(cell / 3) * 180
				return (
					<g key={cell}>
						<rect
							{...line}
							x={x}
							y={y}
							width="159"
							height="179"
						/>
						{cell === 4 ? (
							<rect
								{...fill}
								x={x + 16}
								y={y + 16}
								width="127"
								height="104"
								className={accent}
							/>
						) : (
							<rect
								{...line}
								x={x + 16}
								y={y + 16}
								width="127"
								height="104"
							/>
						)}
						<line
							{...line}
							x1={x + 16}
							y1={y + 140}
							x2={x + 110}
							y2={y + 140}
						/>
						<line
							{...line}
							x1={x + 16}
							y1={y + 156}
							x2={x + 70}
							y2={y + 156}
						/>
					</g>
				)
			})}
		</>
	)
}

/** Фасад: ритм пилонов и перекрытий, свет — в одном окне. */
function Facade({ accent }: { accent: string }) {
	const columns = [0, 64, 112, 192, 232, 328, 360, 480]
	const floors = [60, 150, 240, 330, 420, 510]
	return (
		<>
			{columns.map(x => (
				<line
					key={`c${x}`}
					{...line}
					x1={x || 0.5}
					y1="0"
					x2={x || 0.5}
					y2="600"
				/>
			))}
			{floors.map(y => (
				<line
					key={`f${y}`}
					{...line}
					x1="0"
					y1={y}
					x2="480"
					y2={y}
				/>
			))}
			<path
				{...line}
				d="M0 600 L 480 260"
				opacity="0.5"
			/>
			<rect
				{...fill}
				x="232"
				y="240"
				width="96"
				height="180"
				className={accent}
			/>
		</>
	)
}

const VIEWS: Record<
	SchematicKind,
	{ box: string; body: (props: { accent: string }) => ReactNode }
> = {
	calendar: { box: '0 0 480 360', body: Calendar },
	dashboard: { box: '0 0 480 360', body: Dashboard },
	catalog: { box: '0 0 480 360', body: Catalog },
	facade: { box: '0 0 480 600', body: Facade }
}

/**
 * Схема декоративна: смысл — в тексте рядом. Цвет линий — currentColor
 * контейнера, акцентная заливка — класс `accent` (по умолчанию crimson).
 */
export function Schematic({
	kind,
	className,
	accent = 'fill-crimson'
}: {
	kind: SchematicKind
	className?: string
	accent?: string
}) {
	const { box, body: Body } = VIEWS[kind]
	return (
		<svg
			viewBox={box}
			aria-hidden="true"
			data-a="schematic"
			fill="none"
			stroke="currentColor"
			strokeWidth="1"
			className={cn('block h-auto w-full overflow-visible', className)}
		>
			<defs>
				<marker
					id="schematic-arrow"
					viewBox="0 0 8 8"
					refX="7"
					refY="4"
					markerWidth="8"
					markerHeight="8"
					orient="auto"
				>
					<path d="M0 0 L 8 4 L 0 8" />
				</marker>
			</defs>
			<Body accent={accent} />
		</svg>
	)
}
