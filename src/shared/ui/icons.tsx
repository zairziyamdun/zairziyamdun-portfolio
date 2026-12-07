import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: 16 | 20 | 24 }

function Icon({ size = 16, children, ...props }: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.25}
			strokeLinecap="square"
			aria-hidden="true"
			{...props}
		>
			{children}
		</svg>
	)
}

export const SunIcon = (p: IconProps) => (
	<Icon {...p}>
		<circle
			cx="8"
			cy="8"
			r="3"
		/>
		<path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
	</Icon>
)

export const MoonIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z" />
	</Icon>
)

export const SystemIcon = (p: IconProps) => (
	<Icon {...p}>
		<rect
			x="2"
			y="3"
			width="12"
			height="8"
		/>
		<path d="M5.5 13.5h5M8 11v2.5" />
	</Icon>
)

export const SlidersIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M2 4.5h7M12 4.5h2M2 11.5h2M7 11.5h7" />
		<rect
			x="9"
			y="3"
			width="3"
			height="3"
		/>
		<rect
			x="4"
			y="10"
			width="3"
			height="3"
		/>
	</Icon>
)

export const MenuIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M2 5h12M2 11h12" />
	</Icon>
)

export const ArrowIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M3 8h10M9 4l4 4-4 4" />
	</Icon>
)

export const LayersIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M8 2 14 5.5 8 9 2 5.5Z" />
		<path d="M2 8.5 8 12l6-3.5M2 11.5 8 15l6-3.5" />
	</Icon>
)

export const TeamIcon = (p: IconProps) => (
	<Icon {...p}>
		<circle
			cx="5.5"
			cy="5"
			r="2"
		/>
		<circle
			cx="11"
			cy="5.5"
			r="1.5"
		/>
		<path d="M1.5 13.5c0-2.5 1.8-4 4-4s4 1.5 4 4M10 9.5c2 0 4 1.2 4 3.5" />
	</Icon>
)

export const ShieldIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M8 1.5 13.5 3.5v4c0 3.2-2.3 5.8-5.5 7-3.2-1.2-5.5-3.8-5.5-7v-4Z" />
		<path d="m5.5 8 2 2 3-3.5" />
	</Icon>
)
