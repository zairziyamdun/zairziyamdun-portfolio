import { useTranslations } from 'next-intl'
import { ContactForm } from '@/features/contact-form/ui/contact-form'
import { CopyEmail } from '@/features/copy-email/ui/copy-email'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { ExternalLink } from '@/shared/ui/external-link'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'

const LINK =
	'u-link inline-flex min-h-11 items-center transition-opacity duration-(--dur-micro) hover:opacity-80'

/**
 * Финал: красная плоскость, слева призыв и прямые каналы, справа бланк
 * сообщения — главный путь, письмо сразу приходит в Telegram. LinkedIn и
 * GitHub здесь не повторяются: они есть на обложке и в меню.
 */
export function Contact() {
	const t = useTranslations('contact')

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
				{/* На узком экране бланк идёт сразу после призыва, прямые каналы — последними. */}
				<div className="relative grid gap-12 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-16 lg:px-10 lg:py-24">
					<div className="lg:col-span-5">
						<SectionLabel
							index={5}
							accentClassName="text-crimson-fg"
						>
							{t('label')}
						</SectionLabel>
						<h2
							id="contact-title"
							className="display-type mt-6 text-[clamp(3.5rem,8.4vw,7.5rem)] leading-[0.86]"
						>
							{t.rich('cta', maskLineTags())}
						</h2>
						<p className="mt-8 max-w-[38ch] text-[1.0625rem] leading-relaxed">
							{t('lead')}
						</p>
					</div>
					<div
						data-m="contact-sheet"
						className="flex lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
					>
						<ContactForm className="w-full" />
					</div>
					<dl
						aria-label={t('channels')}
						className="grid grid-cols-2 content-end gap-x-8 gap-y-6 lg:col-span-5"
					>
						<div className="col-span-2 grid gap-1">
							<dt className="label-mono">{t('email')}</dt>
							<dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
								<a
									href={`mailto:${site.email}`}
									className={cn(
										LINK,
										'break-all font-medium text-[clamp(1.25rem,2vw,1.625rem)]'
									)}
								>
									{site.email}
								</a>
								<CopyEmail
									email={site.email}
									tone="inverse"
								/>
							</dd>
						</div>
						<div className="grid gap-1">
							<dt className="label-mono">Telegram</dt>
							<dd>
								<ExternalLink
									href={site.telegram}
									className={cn(LINK, 'font-medium text-[1.125rem]')}
								>
									{site.telegramHandle}
								</ExternalLink>
							</dd>
						</div>
						<div className="grid gap-1">
							<dt className="label-mono">{t('where')}</dt>
							<dd className="min-h-11 content-center text-[1.125rem]">
								{t('location')}
							</dd>
						</div>
					</dl>
				</div>
			</div>
			<footer className="label-mono flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-6 text-fg-muted sm:px-8 lg:px-10">
				<span>{t('copyright', { year: 2026 })}</span>
			</footer>
		</section>
	)
}
