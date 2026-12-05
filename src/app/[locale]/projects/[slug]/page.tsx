import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { findProject, projects } from '@/entities/project/model/projects'
import { routing } from '@/shared/i18n/routing'
import { ProjectCasePage } from '@/views/project-case/ui/project-case-page'

export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
	params
}: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
	const { locale, slug } = await params
	const project = findProject(slug)
	if (!project || !hasLocale(routing.locales, locale)) return {}
	const t = await getTranslations({ locale })
	return {
		title: `${project.name} — ${t(`projects.${project.slug}.type`)} · ${t('profile.name')}`,
		description: t(`projects.${project.slug}.summary`)
	}
}

export default async function Page({
	params
}: PageProps<'/[locale]/projects/[slug]'>) {
	const { locale, slug } = await params
	const project = findProject(slug)
	if (!project || !hasLocale(routing.locales, locale)) notFound()
	setRequestLocale(locale)
	return <ProjectCasePage project={project} />
}
