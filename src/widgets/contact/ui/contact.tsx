import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { ContactForm } from '@/features/contact-form/ui/contact-form'
import { CopyEmail } from '@/features/copy-email/ui/copy-email'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'

const LINK =
	'u-link inline-flex min-h-11 items-center transition-opacity duration-(--dur-micro) hover:opacity-80'

function Channel({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="relative grid gap-1.5 py-4">
			<span
				aria-hidden="true"
				className="absolute inset-x-0 top-0 h-px bg-crimson-fg/40"
			/>
			<dt className="label-mono">{label}</dt>
			<dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
				{children}
			</dd>
		</div>
	)
}

/**
 * Финал: красная плоскость с прямым призывом, формой и каналами связи.
 * Форма — главный путь: сообщение сразу приходит в Telegram; почта с
 * копированием остаётся запасным.
 */
export function Contact() {
	const t = useTranslations('contact')
	const githubHandle = site.github.split('/').at(-1)
	const linkedinHandle = site.linkedin.split('/').at(-1)

	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			data-scene="contact"
			className="scroll-mt-(--topbar-h) overflow-x-clip"
		>
			<div
				data-m="contact-block"
				className="relative text-crimson-fg"
			>
				<div
					aria-hidden="true"
					className="absolute inset-0 bg-crimson"
				/>
				<div className="relative grid gap-12 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-24">
					<div className="lg:col-span-7">
						<div>
							<SectionLabel
								index={5}
								accentClassName="text-crimson-fg"
							>
								{t('label')}
							</SectionLabel>
						</div>
						<h2
							id="contact-title"
							className="display-type mt-6 text-[clamp(3.5rem,10vw,8rem)] leading-[0.86]"
						>
							{t.rich('cta', maskLineTags())}
						</h2>
					</div>
					<div className="flex flex-col justify-end lg:col-span-5">
						<p className="max-w-[44ch] text-[1.0625rem] leading-relaxed">
							{t('lead')}
						</p>
						<ContactForm className="mt-10" />
						<p className="label-mono mt-14">{t('direct')}</p>
						<dl
							aria-label={t('channels')}
							className="mt-4 border-crimson-fg/40 border-b"
						>
							<Channel label={t('email')}>
								<a
									href={`mailto:${site.email}`}
									className={cn(
										LINK,
										'break-all font-medium text-[clamp(1.25rem,2.4vw,1.75rem)]'
									)}
								>
									{site.email}
								</a>
								<CopyEmail
									email={site.email}
									tone="inverse"
								/>
							</Channel>
							<Channel label="Telegram">
								<ExternalLink
									href={site.telegram}
									className={LINK}
								>
									{site.telegramHandle}
								</ExternalLink>
							</Channel>
							<Channel label="LinkedIn">
								<ExternalLink
									href={site.linkedin}
									className={LINK}
								>
									{linkedinHandle}
								</ExternalLink>
							</Channel>
							<Channel label="GitHub">
								<ExternalLink
									href={site.github}
									className={LINK}
								>
									{githubHandle}
								</ExternalLink>
							</Channel>
						</dl>
						<p className="label-mono mt-6">{t('location')}</p>
					</div>
				</div>
			</div>
			<footer className="label-mono flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-6 text-fg-muted sm:px-8 lg:px-10">
				<span>{t('copyright', { year: 2026 })}</span>
			</footer>
		</section>
	)
}
