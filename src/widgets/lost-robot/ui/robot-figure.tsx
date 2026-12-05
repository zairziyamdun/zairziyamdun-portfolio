/** Пара глаз-крестиков: ими робот «выключен» при старте и после кружения. */
function CrossEyes() {
	return (
		<g
			className="robot-stroke-signal"
			strokeWidth="5"
		>
			<path d="M91 89l14 14M105 89l-14 14" />
			<path d="M135 89l14 14M149 89l-14 14" />
		</g>
	)
}

/**
 * Разметка робота без состояния: всё движение задаётся классами из
 * `lost-robot.css`, поэтому без анимации остаётся спокойная финальная поза.
 */
export function RobotFigure({ clipId }: { clipId: string }) {
	return (
		<>
			<defs>
				<clipPath id={clipId}>
					<rect
						x="70"
						y="64"
						width="100"
						height="70"
						rx="26"
					/>
				</clipPath>
			</defs>

			<ellipse
				className="robot-shadow"
				cx="120"
				cy="246"
				rx="52"
				ry="7"
			/>

			<g className="robot-spin">
				<g className="robot-bob">
					<g className="robot-boot">
						<g className="robot-arm-left">
							<rect
								className="robot-shell"
								x="58"
								y="168"
								width="14"
								height="42"
								rx="7"
							/>
						</g>
						<g className="robot-arm-right">
							<rect
								className="robot-shell"
								x="168"
								y="168"
								width="14"
								height="42"
								rx="7"
							/>
						</g>
						<rect
							className="robot-shell"
							x="78"
							y="158"
							width="84"
							height="72"
							rx="24"
						/>
						<circle
							className="robot-core"
							cx="120"
							cy="192"
							r="10"
						/>

						<path
							className="robot-stroke"
							d="M120 48V30"
						/>
						<circle
							className="robot-antenna"
							cx="120"
							cy="24"
							r="7"
						/>
						<rect
							className="robot-shell"
							x="42"
							y="80"
							width="14"
							height="40"
							rx="6"
						/>
						<rect
							className="robot-shell"
							x="184"
							y="80"
							width="14"
							height="40"
							rx="6"
						/>
						<rect
							className="robot-shell"
							x="54"
							y="48"
							width="132"
							height="104"
							rx="40"
						/>
						<rect
							className="robot-screen"
							x="70"
							y="64"
							width="100"
							height="70"
							rx="26"
						/>

						<g clipPath={`url(#${clipId})`}>
							<rect
								className="robot-scan"
								x="70"
								y="62"
								width="100"
								height="4"
							/>
							<g className="robot-face">
								<g className="robot-look">
									<g className="robot-eyes">
										<rect
											className="robot-fill-signal"
											x="92"
											y="86"
											width="12"
											height="20"
											rx="6"
										/>
										<rect
											className="robot-fill-signal"
											x="136"
											y="86"
											width="12"
											height="20"
											rx="6"
										/>
									</g>
									<path
										className="robot-smile robot-stroke-signal"
										d="M106 114q14 12 28 0"
										pathLength="1"
										strokeWidth="4"
									/>
								</g>
							</g>
							<g className="robot-cross-boot">
								<CrossEyes />
							</g>
							<g className="robot-cross-dizzy">
								<CrossEyes />
								<circle
									className="robot-stroke-signal"
									cx="120"
									cy="118"
									r="4"
									strokeWidth="3"
								/>
							</g>
						</g>
					</g>
				</g>
			</g>
		</>
	)
}
