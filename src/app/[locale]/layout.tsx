import type { Metadata } from 'next'
import {
	Geologica,
	IBM_Plex_Mono,
	Onest,
	Sofia_Sans_Extra_Condensed
} from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { earlyScript } from '@/features/experience-settings/model/early-script'
import { ExperienceSync } from '@/features/experience-settings/ui/experience-sync'
import { LocaleCipher } from '@/features/locale-switch/ui/locale-cipher'
import { ThemeSync } from '@/features/theme-switch/ui/theme-sync'
import { routing } from '@/shared/i18n/routing'
import { cn } from '@/shared/lib/cn'
import { SiteHeader } from '@/widgets/site-header/ui/site-header'
import '../globals.css'

const onest = Onest({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	variable: '--font-onest',
	display: 'swap'
})

// Вариативный: «Flexible» в About меняет насыщенность по оси wght.
const sofiaCondensed = Sofia_Sans_Extra_Condensed({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	variable: '--font-sofia-condensed',
	display: 'swap'
})

// Широкий гротеск для имени на обложке: ось SHRP даёт клиновидные окончания, а казахские буквы есть все.
const geologica = Geologica({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	axes: ['SHRP'],
	variable: '--font-geologica',
	display: 'swap'
})

const plexMono = IBM_Plex_Mono({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['400', '500'],
	variable: '--font-plex-mono',
	display: 'swap'
})

// Open Graph ждёт локаль вида язык_СТРАНА, а не код из адреса.
const OG_LOCALE = { ru: 'ru_RU', kk: 'kk_KZ', en: 'en_US' } as const

export function generateStaticParams() {
	return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({
	params
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) return {}
	const t = await getTranslations({ locale, namespace: 'meta' })
	// Картинку превью Next берёт из opengraph-image рядом; здесь — текст карточки.
	const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
	return {
		// Без адреса сайта на Vercel Next сам берёт домен прода (DEP-002).
		metadataBase: siteUrl ? new URL(siteUrl) : undefined,
		title: t('title'),
		description: t('description'),
		openGraph: {
			type: 'website',
			title: t('title'),
			description: t('description'),
			locale: OG_LOCALE[locale]
		},
		twitter: {
			card: 'summary_large_image',
			title: t('title'),
			description: t('description')
		}
	}
}

export default async function LocaleLayout({
	children,
	params
}: LayoutProps<'/[locale]'>) {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) notFound()
	setRequestLocale(locale)
	const t = await getTranslations({ locale, namespace: 'shell' })

	return (
		<html
			lang={locale}
			// Next отключает плавную прокрутку на время смены маршрута: кейс открывается сверху, без проезда.
			data-scroll-behavior="smooth"
			className={cn(
				onest.variable,
				sofiaCondensed.variable,
				geologica.variable,
				plexMono.variable
			)}
			suppressHydrationWarning
		>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: статичный скрипт темы до первой отрисовки */}
				<script dangerouslySetInnerHTML={{ __html: earlyScript }} />
			</head>
			<body>
				<NextIntlClientProvider>
					<a
						href="#content"
						className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
					>
						{t('skipToContent')}
					</a>
					<ExperienceSync />
					<ThemeSync />
					<LocaleCipher />
					<SiteHeader />
					<main
						id="content"
						className="min-h-[calc(100dvh-var(--topbar-h))]"
					>
						{children}
					</main>
				</NextIntlClientProvider>
			</body>
		</html>
	)
}
