import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cacheLife } from 'next/cache'
import { ImageResponse } from 'next/og'
import { hasLocale } from 'next-intl'
import { routing } from '@/shared/i18n/routing'
import { STACK } from '@/widgets/hero/model/stack'
import { loadGoogleFont } from './_og/load-font'

const size = { width: 1200, height: 630 }

// Satori не видит CSS-переменные: значения повторяют токены тёмной полосы из globals.css.
const color = {
	band: '#151515',
	bandFg: '#e7e3db',
	bandMuted: '#aaa9a5',
	bandBorder: '#3a3936',
	bandAccent: '#ec5f72',
	crimson: '#9e1728',
	crimsonFg: '#e7e3db'
} as const

const ASSETS = join(process.cwd(), 'src/app/[locale]/_og')

// Словарь читается напрямую: next-intl обращается к заголовкам запроса, а превью собирается без запроса.
async function messagesOf(locale: string) {
	const safe = hasLocale(routing.locales, locale)
		? locale
		: routing.defaultLocale
	return (await import(`@/shared/i18n/messages/${safe}.json`)).default
}

async function dataUrl(file: string, mime: string) {
	const data = await readFile(join(ASSETS, file))
	return `data:${mime};base64,${data.toString('base64')}`
}

// С cacheComponents некешированный IO на запросе роняет роут в 500: шрифты и картинки — только из кеша.
async function loadAssets(locale: string) {
	'use cache'
	cacheLife('max')
	const { hero } = await messagesOf(locale)
	const name = [hero.firstName, hero.lastName]
	const place = [hero.location, hero.timezone]
	const stack = STACK.join('  ·  ')

	const [wide, sans, mono, portrait, mountains] = await Promise.all([
		loadGoogleFont('Geologica', 800, `${name.join('')}*`.toUpperCase()),
		loadGoogleFont('Onest', 500, hero.pitch),
		loadGoogleFont(
			'IBM Plex Mono',
			500,
			`${hero.label}${place.join('')}`.toUpperCase() + stack
		),
		dataUrl('portrait.png', 'image/png'),
		dataUrl('mountains.jpg', 'image/jpeg')
	])
	return { wide, sans, mono, portrait, mountains }
}

export async function generateImageMetadata({
	params
}: {
	params: Promise<{ locale: string }> | { locale: string }
}) {
	const { locale } = await params
	const { meta } = await messagesOf(locale)
	return [{ id: 'cover', alt: meta.title, size, contentType: 'image/png' }]
}

/** Превью ссылки — обложка главной в формате 1200×630: имя, роль, обещание, портрет. */
export default async function OpenGraphImage({
	params
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	const { hero } = await messagesOf(locale)

	const name = [hero.firstName, hero.lastName]
	const label = hero.label
	const pitch = hero.pitch
	const stack = STACK.join('  ·  ')
	const place = [hero.location, hero.timezone]

	const { wide, sans, mono, portrait, mountains } = await loadAssets(locale)

	return new ImageResponse(
		<div
			style={{
				display: 'flex',
				position: 'relative',
				width: '100%',
				height: '100%',
				background: color.band,
				color: color.bandFg,
				fontFamily: 'Onest'
			}}
		>
			{/* Правая половина: crimson-плоскость, горы и портрет, как на обложке. */}
			<div
				style={{
					position: 'absolute',
					top: 40,
					right: 48,
					bottom: 96,
					left: 760,
					background: color.crimson
				}}
			/>
			{/* biome-ignore lint/performance/noImgElement: Satori рисует только <img>, next/image ему не подходит */}
			<img
				src={mountains}
				alt=""
				width={300}
				height={168}
				style={{
					position: 'absolute',
					right: 48,
					bottom: 96,
					objectFit: 'cover'
				}}
			/>
			{/* biome-ignore lint/performance/noImgElement: Satori рисует только <img>, next/image ему не подходит */}
			<img
				src={portrait}
				alt=""
				width={600}
				height={600}
				style={{ position: 'absolute', right: 40, bottom: 0 }}
			/>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: 140,
					backgroundImage: `linear-gradient(to top, ${color.band}, transparent)`
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 64,
					right: 80,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'flex-end',
					fontFamily: 'Plex Mono',
					fontSize: 18,
					letterSpacing: '0.08em',
					textTransform: 'uppercase',
					color: color.crimsonFg
				}}
			>
				<span>{place[0]}</span>
				<span>{place[1]}</span>
			</div>

			{/* Левая половина: роль, имя, обещание и стек. */}
			<div
				style={{
					position: 'relative',
					display: 'flex',
					flexDirection: 'column',
					width: 700,
					padding: '64px 0 56px 64px'
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 18,
						fontFamily: 'Plex Mono',
						fontSize: 20,
						letterSpacing: '0.14em',
						textTransform: 'uppercase'
					}}
				>
					<div
						style={{ width: 12, height: 12, background: color.bandAccent }}
					/>
					<span>{label}</span>
					<div
						style={{ width: 120, height: 1, background: color.bandBorder }}
					/>
				</div>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						marginTop: 40,
						fontFamily: 'Geologica',
						fontSize: 104,
						lineHeight: 0.92,
						letterSpacing: '-0.035em',
						textTransform: 'uppercase'
					}}
				>
					<span>{name[0]}</span>
					<span style={{ color: color.bandAccent }}>
						{name[1]}
						<span style={{ fontSize: 52, marginLeft: 6 }}>*</span>
					</span>
				</div>
				<div
					style={{
						marginTop: 40,
						maxWidth: 560,
						fontSize: 30,
						lineHeight: 1.3
					}}
				>
					{pitch}
				</div>
				<div
					style={{
						display: 'flex',
						maxWidth: 580,
						marginTop: 'auto',
						paddingTop: 20,
						borderTop: `1px solid ${color.bandBorder}`,
						fontFamily: 'Plex Mono',
						fontSize: 18,
						color: color.bandMuted
					}}
				>
					{stack}
				</div>
			</div>
		</div>,
		{
			...size,
			fonts: [
				{ name: 'Geologica', data: wide, weight: 800, style: 'normal' },
				{ name: 'Onest', data: sans, weight: 500, style: 'normal' },
				{ name: 'Plex Mono', data: mono, weight: 500, style: 'normal' }
			]
		}
	)
}
