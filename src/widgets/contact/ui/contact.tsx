import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { CopyEmail } from '@/features/copy-email/ui/copy-email'
import { LocaleSwitch } from '@/features/locale-switch/ui/locale-switch'
import { ThemeSwitch } from '@/features/theme-switch/ui/theme-switch'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { mainStack, moreStack } from '../model/stack'

const CHIP =
	'inline-flex h-9 items-center rounded-[0.375rem] border border-fg/70 px-4 text-[0.875rem]'
const LINK =
	'u-link pb-0.5 transition-colors duration-(--dur-micro) hover:text-accent'

function Chip({ children, more }: { children: ReactNode; more?: boolean }) {
	return (
		<li
			data-a="chip"
			className={cn(
				CHIP,
				more && 'hidden group-has-[details[open]]/stack:inline-flex'
			)}
		>
			{children}
		</li>
	)
}

/** Финал по эталону: стек слева, красный призыв справа, прямые каналы — подвалом. */
export function Contact() {
	const t = useTranslations('contact')
	const githubHandle = site.github.split('/').at(-1)

	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			data-scene="contact"
			className="scroll-mt-(--topbar-h) overflow-x-clip"
		>
			<div className="grid gap-8 pt-6 lg:grid-cols-[41fr_59fr] lg:gap-10">
				<div className="px-4 lg:pl-10">
					<h2
						data-a="stack-label"
						className="label-mono text-[0.9375rem] tracking-[0.18em]"
					>
						{t('stackLabel')}
					</h2>
					{/* «+» раскрывает остальной стек прямо в строке, как на эталоне. */}
					<ul className="group/stack mt-5 flex flex-wrap items-center gap-2.5">
						{mainStack.map(item => (
							<Chip key={item}>{item}</Chip>
						))}
						{moreStack.map(item => (
							<Chip
								key={item}
								more
							>
								{item}
							</Chip>
						))}
						<li data-a="chip">
							<details>
								<summary className="inline-flex h-9 w-10 cursor-pointer list-none items-center justify-center text-[1.75rem] font-light transition-colors duration-(--dur-fast) hover:text-accent pointer-coarse:size-11 [&::-webkit-details-marker]:hidden">
									<span
										aria-hidden="true"
										className="transition-transform duration-(--dur-standard) group-has-[details[open]]/stack:rotate-45"
									>
										+
									</span>
									<span className="sr-only">{t('stackMore')}</span>
								</summary>
							</details>
						</li>
					</ul>
				</div>
				{/* Финал: красная поверхность раскрывается справа, затем строки призыва и кнопка. */}
				<div
					data-a="cta"
					className="relative flex min-h-56 items-center justify-between gap-6 px-6 py-8 text-crimson-fg sm:px-8 lg:min-h-48"
				>
					<div
						aria-hidden="true"
						data-a="surface"
						className="hatch-dark absolute inset-0 bg-crimson"
					/>
					<h2
						id="contact-title"
						data-a="title"
						className="display-type relative text-[clamp(2.5rem,6vw,3.75rem)] leading-[0.92]"
					>
						{t.rich('cta', maskLineTags())}
					</h2>
					<a
						href={`mailto:${site.email}`}
						data-a="circle"
						className="group relative grid size-20 shrink-0 place-items-center rounded-full bg-crimson-fg text-band transition-[scale] duration-(--dur-ui) ease-(--ease-fluid) hover:scale-105 active:scale-[0.97] lg:mr-6 lg:size-22"
					>
						<span
							aria-hidden="true"
							className="text-[2.5rem] leading-none font-light transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-1 group-hover:-translate-y-1"
						>
							↗
						</span>
						<span className="sr-only">{t('write')}</span>
					</a>
				</div>
			</div>
			<footer
				data-a="footer"
				className="flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-6 text-[0.9375rem] lg:px-10"
			>
				<span className="flex flex-wrap items-center gap-3">
					<a
						href={`mailto:${site.email}`}
						className={LINK}
					>
						{site.email}
					</a>
					<CopyEmail email={site.email} />
				</span>
				<ExternalLink
					href={site.telegram}
					className={LINK}
				>
					Telegram · {site.telegramHandle}
				</ExternalLink>
				<ExternalLink
					href={site.github}
					className={LINK}
				>
					GitHub · {githubHandle}
				</ExternalLink>
				{/* На десктопе язык и тема — в шапке; здесь они для мобильного подвала. */}
				<span className="flex items-center gap-2 lg:hidden">
					<LocaleSwitch />
					<ThemeSwitch />
				</span>
				<span className="label-mono text-fg-muted lg:ml-auto">
					{t('location')} · {t('copyright', { year: 2026 })}
				</span>
			</footer>
		</section>
	)
}
