import { useTranslations } from 'next-intl'
import { Link } from '@/shared/i18n/navigation'
import { ArrowIcon } from '@/shared/ui/icons'
import { LostRobot } from '@/widgets/lost-robot/ui/lost-robot'

export function NotFoundPage() {
	const t = useTranslations('notFound')

	return (
		<section
			aria-labelledby="not-found-title"
			className="grid min-h-[calc(100dvh-var(--topbar-h))] content-center items-center gap-10 px-4 py-10 lg:grid-cols-12 lg:gap-8 lg:px-10"
		>
			<div className="lg:col-span-6">
				<p className="label-mono flex items-center gap-2 text-fg-muted">
					<span
						aria-hidden="true"
						className="size-1.5 shrink-0 bg-signal"
					/>
					{t('label')}
				</p>
				<h1
					id="not-found-title"
					className="mt-6 text-5xl font-medium tracking-[-0.03em] text-balance sm:text-6xl"
				>
					{t('title')}
				</h1>
				<p className="mt-6 max-w-[48ch] text-lg text-pretty text-fg-muted">
					{t('text')}
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Link
						href="/"
						className="inline-flex h-11 items-center gap-3 rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity duration-(--dur-fast) hover:opacity-90"
					>
						{t('home')}
						<ArrowIcon />
					</Link>
					<Link
						href={{ pathname: '/', hash: 'projects' }}
						className="inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors duration-(--dur-fast) hover:bg-surface"
					>
						{t('projects')}
					</Link>
				</div>
			</div>

			<div className="grid place-items-center lg:col-span-6">
				<LostRobot />
			</div>
		</section>
	)
}
