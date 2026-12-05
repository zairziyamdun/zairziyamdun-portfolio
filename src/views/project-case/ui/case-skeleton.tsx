/**
 * Оболочка кейса, пока подгружается его содержимое: повторяет сетку шапки
 * кейса и слот схемы, чтобы при появлении текста ничего не прыгало.
 */
export function CaseSkeleton() {
	return (
		<div
			aria-hidden="true"
			className="px-4 py-10 lg:px-10 lg:py-16"
		>
			<div className="h-6 w-32 bg-surface" />
			<div className="mt-8 grid gap-8 lg:grid-cols-12">
				<div className="lg:col-span-8">
					<div className="h-4 w-64 max-w-full bg-surface" />
					<div className="mt-4 h-[clamp(3.5rem,10.5vw,7rem)] w-3/5 bg-surface" />
					<div className="mt-6 h-20 max-w-[60ch] bg-surface" />
				</div>
				<div className="h-40 bg-surface lg:col-span-4" />
			</div>
			<div className="mt-12 aspect-[4/3] w-full bg-surface" />
		</div>
	)
}
