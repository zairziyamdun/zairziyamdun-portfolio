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

export const DocumentIcon = (p: IconProps) => (
	<Icon {...p}>
		<path d="M3.5 1.5h6l3 3v10h-9Z" />
		<path d="M9.5 1.5v3h3M5.5 8h5M5.5 10.5h5M5.5 13h3" />
	</Icon>
)

/** Знаки сервисов — залитые, по официальной форме; размер и цвет как у остальных иконок. */
function BrandIcon({ size = 16, d, ...props }: IconProps & { d: string }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<path d={d} />
		</svg>
	)
}

export const GitHubIcon = (p: IconProps) => (
	<BrandIcon
		{...p}
		d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
	/>
)

export const LinkedInIcon = (p: IconProps) => (
	<BrandIcon
		{...p}
		d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.71 1.637-1.46 3.37-1.46 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
	/>
)
