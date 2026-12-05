import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Suspense } from 'react'
import { findProject, projects } from '@/entities/project/model/projects'
import { routing } from '@/shared/i18n/routing'
import { CaseSkeleton } from '@/views/project-case/ui/case-skeleton'
import { ProjectCasePage } from '@/views/project-case/ui/project-case-page'

type Params = PageProps<'/[locale]/projects/[slug]'>['params']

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
		title: `${project.name} — ${t(`projects.${project.slug}.type`)} · ${t('hero.name')}`,
		description: t(`projects.${project.slug}.summary`)
	}
}

/** Кейс по адресу: params читаются здесь, под Suspense страницы. */
async function CaseBySlug({ params }: { params: Params }) {
	const { locale, slug } = await params
	const project = findProject(slug)
	if (!project || !hasLocale(routing.locales, locale)) notFound()
	setRequestLocale(locale)
	return <ProjectCasePage project={project} />
}

// URL-данные читаются внутри Suspense: оболочка маршрута общая для всех кейсов, переход мгновенный.
export default function Page({
	params
}: PageProps<'/[locale]/projects/[slug]'>) {
	return (
		<Suspense fallback={<CaseSkeleton />}>
			<CaseBySlug params={params} />
		</Suspense>
	)
}
