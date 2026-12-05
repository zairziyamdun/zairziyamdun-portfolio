import Image from 'next/image'
import { useTranslations } from 'next-intl'
import portrait from '@/shared/assets/portrait.webp'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'
import { ArrowIcon } from '@/shared/ui/icons'

const FACTS = ['experience', 'location', 'format', 'status'] as const

export function Profile() {
	const t = useTranslations('profile')

	return (
		<section
			id="profile"
			aria-labelledby="profile-title"
			className="grid scroll-mt-(--topbar-h) gap-10 px-4 py-10 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-16"
		>
			<div className="lg:col-span-7 lg:pr-8">
				<p className="label-mono text-fg-muted">
					{t('role')} · {t('roleStack')}
				</p>
				<h1
					id="profile-title"
					className="mt-6 text-5xl font-medium tracking-[-0.03em] text-balance sm:text-6xl xl:text-[5.5rem] xl:leading-[0.95]"
				>
					{t('name')}
				</h1>
				<p className="mt-6 text-2xl tracking-[-0.01em] text-balance sm:text-3xl">
					{t('tagline')}
				</p>
				<p className="mt-6 max-w-[60ch] text-pretty text-fg-muted">
					{t('summary')}
				</p>

				<h2 className="sr-only">{t('facts.label')}</h2>
				<ul className="mt-8 grid border-y border-border sm:grid-cols-2">
					{FACTS.map(fact => (
						<li
							key={fact}
							className="flex items-center gap-2 border-border py-3 text-sm odd:sm:border-r even:sm:pl-4 [&:nth-child(n+2)]:border-t sm:[&:nth-child(2)]:border-t-0"
						>
							{fact === 'status' ? (
								<span
									aria-hidden="true"
									className="size-1.5 shrink-0 bg-signal"
								/>
							) : null}
							{t(`facts.${fact}`)}
						</li>
					))}
				</ul>

				<div className="mt-8 flex flex-wrap gap-3">
					<Link
						href={{ pathname: '/', hash: 'projects' }}
						className="inline-flex h-11 items-center gap-3 rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity duration-(--dur-fast) hover:opacity-90"
					>
						{t('actions.projects')}
						<ArrowIcon />
					</Link>
					<a
						href={`mailto:${site.email}`}
						className="inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors duration-(--dur-fast) hover:bg-surface"
					>
						{t('actions.write')}
					</a>
					{site.cvUrl ? (
						<a
							href={site.cvUrl}
							download
							className="inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors duration-(--dur-fast) hover:bg-surface"
						>
							{t('actions.cv')}
						</a>
					) : null}
				</div>
			</div>

			<figure className="relative self-start lg:col-span-5">
				<Image
					src={portrait}
					alt={t('portraitAlt')}
					priority
					placeholder="blur"
					sizes="(min-width: 1024px) 36vw, (min-width: 640px) 60vw, 100vw"
					className="aspect-square w-full max-w-md rounded-md border border-border object-cover lg:max-w-none"
				/>
				<span
					aria-hidden="true"
					className="absolute top-0 right-0 size-2 bg-signal max-lg:hidden"
				/>
			</figure>
		</section>
	)
}
