import { useTranslations } from 'next-intl'
import { SectionNav } from '@/features/section-nav/ui/section-nav'
import { Link } from '@/shared/i18n/navigation'
import { Breadcrumbs } from './breadcrumbs'
import { HeaderShell } from './header-shell'
import { MobileNav } from './mobile-nav'
import { PrefsMenu } from './prefs-menu'

/**
 * Шапка как строка разметки: монограмма, четыре раздела, одна кнопка
 * настроек и единственный призыв. Контакты — только за красной кнопкой.
 */
export function SiteHeader() {
	const t = useTranslations()

	return (
		<HeaderShell className="sticky top-0 z-20 flex h-(--topbar-h) items-center gap-3 border-border/60 border-b bg-bg/95 px-4 backdrop-blur-sm sm:px-8 lg:gap-8 lg:px-10">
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
				className="hidden lg:ml-auto lg:block"
			>
				<SectionNav
					layout="row"
					exclude={['contact']}
				/>
			</nav>
			<div className="ml-auto flex items-center gap-2 lg:ml-6 lg:gap-3">
				<PrefsMenu />
				<Link
					href={{ pathname: '/', hash: 'contact' }}
					className="group flex h-11 items-center gap-3 whitespace-nowrap bg-crimson px-4 font-medium text-[0.8125rem] text-crimson-fg uppercase tracking-wide transition-[background-color,color,scale] duration-(--dur-fast) hover:bg-fg hover:text-bg active:scale-[0.97] sm:px-6"
				>
					{t('actions.letsTalk')}
					<span
						aria-hidden="true"
						className="transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					>
						↗
					</span>
				</Link>
				<MobileNav />
			</div>
		</HeaderShell>
	)
}
