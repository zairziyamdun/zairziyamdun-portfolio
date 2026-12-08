import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { Link } from '@/shared/i18n/navigation'

/** Красная полоса в конце страниц проектов: посетитель, дочитавший до конца, сразу может написать. */
export function DiscussCta() {
	const t = useTranslations()

	return (
		<aside className="bg-crimson px-4 py-12 text-crimson-fg sm:px-8 lg:px-10 lg:py-16">
			<div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
				<div className="lg:col-span-7">
					<p className="display-type text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.9]">
						{t('case.discussTitle')}
					</p>
					<p className="mt-4 max-w-[44ch] text-[1.0625rem]">
						{t('case.discussText')}
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
					<a
						href={`mailto:${site.email}`}
						className="group flex h-13 items-center gap-4 bg-crimson-fg px-6 font-medium text-[0.875rem] text-crimson uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-band hover:text-band-fg active:scale-[0.97]"
					>
						{t('actions.write')}
						<span aria-hidden="true">↗</span>
					</a>
					<Link
						href={{ pathname: '/', hash: 'contact' }}
						className="u-link flex min-h-11 items-center font-medium text-[0.875rem] uppercase tracking-wide"
					>
						{t('nav.contact')}
					</Link>
				</div>
			</div>
		</aside>
	)
}
