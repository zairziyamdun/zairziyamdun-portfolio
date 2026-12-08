import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { type Locale, routing } from '@/shared/i18n/routing'
import { ProjectsPage } from '@/views/projects/ui/projects-page'

export async function generateMetadata({
	params
}: PageProps<'/[locale]/projects'>): Promise<Metadata> {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) return {}
	const t = await getTranslations({ locale, namespace: 'projectsPage' })
	return {
		title: t('metaTitle'),
		description: t('metaDescription')
	}
}

export default async function Page({
	params
}: PageProps<'/[locale]/projects'>) {
	const { locale } = await params
	setRequestLocale(locale as Locale)
	return <ProjectsPage />
}
