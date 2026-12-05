import { useTranslations } from 'next-intl'
import { ExperiencePanel } from '@/features/experience-settings/ui/experience-panel'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { Link } from '@/shared/i18n/navigation'
import { cn } from '@/shared/lib/cn'
import { Breadcrumbs } from './breadcrumbs'
import { HeaderPrefs } from './header-prefs'
import { MobileNav } from './mobile-nav'

const NAV_LINK =
	'flex h-11 items-center whitespace-nowrap text-[0.8125rem] font-medium uppercase tracking-wide transition-colors duration-(--dur-fast)'

/** Шапка по эталону: монограмма, разделы по центру, контакт и красная кнопка справа. */
export function SiteHeader() {
	const t = useTranslations()

	return (
		<header className="sticky top-0 z-20 flex h-(--topbar-h) items-center gap-4 bg-bg/95 px-4 backdrop-blur-sm lg:gap-8 lg:px-10">
			<MobileNav />
			<Link
				href="/"
				className="display-type flex min-h-11 items-center text-[2.5rem]"
			>
				{/* Имя для скринридера целиком: монограмма — только картинка. */}
				<span aria-hidden="true">
					ZZ<span className="text-accent">.</span>
				</span>
				<span className="sr-only">{t('hero.name')}</span>
			</Link>
			<Breadcrumbs />
			<nav
				aria-label={t('shell.mainNav')}
				className="hidden lg:ml-4 lg:block xl:ml-[min(10vw,8rem)]"
			>
				<SectionNav
					layout="row"
					exclude={['contact']}
				/>
			</nav>
			<div className="ml-auto flex items-center gap-2 lg:gap-4">
				<Link
					href={{ pathname: '/', hash: 'contact' }}
					className={cn(NAV_LINK, 'hidden hover:text-accent xl:flex')}
				>
					{t('nav.contact')}
				</Link>
				<HeaderPrefs />
				<ExperiencePanel />
				<Link
					href={{ pathname: '/', hash: 'contact' }}
					className={cn(
						NAV_LINK,
						'group gap-3 bg-crimson px-4 text-crimson-fg transition-[background-color,color,scale] hover:bg-fg hover:text-bg active:scale-[0.97] sm:px-6'
					)}
				>
					{t('actions.letsTalk')}
					<span
						aria-hidden="true"
						className="transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					>
						↗
					</span>
				</Link>
			</div>
		</header>
	)
}
