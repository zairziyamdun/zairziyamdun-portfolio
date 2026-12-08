import { Schematic } from '@/shared/ui/schematic'
import { MODULES, WINDOW, wiring } from '../model/morph'

const WIRE = wiring(MODULES)

/**
 * Чертёж фасада и слой морфа поверх него. Без движения видна простая форма —
 * освещённое окно; модули и разводка ждут сцену (features/motion, about).
 * Контур окна рисует сама схема: когда модули расходятся, на месте формы
 * остаётся пустая рама.
 */
export function EngineeringMorph() {
	return (
		<div className="relative">
			<Schematic
				kind="facade"
				accent="fill-none"
			/>
			<svg
				viewBox="0 0 480 600"
				aria-hidden="true"
				fill="none"
				stroke="currentColor"
				strokeWidth="1"
				className="absolute inset-0 block size-full overflow-visible"
			>
				<path
					data-m="morph-wire"
					d={WIRE}
					pathLength={1}
					strokeDasharray="1 1"
					strokeDashoffset="1"
					strokeWidth="1.5"
					className="stroke-accent"
				/>
				<rect
					data-m="morph-whole"
					{...WINDOW}
					className="fill-crimson"
				/>
				{MODULES.map(({ from, to }) => (
					<rect
						key={`${to.x}-${to.y}`}
						data-m="morph-module"
						data-to={`${to.x} ${to.y} ${to.width} ${to.height}`}
						{...from}
						opacity="0"
						className="fill-crimson"
					/>
				))}
			</svg>
		</div>
	)
}
