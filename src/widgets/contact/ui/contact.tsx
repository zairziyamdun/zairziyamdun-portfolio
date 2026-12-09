import { useTranslations } from 'next-intl'
import { ContactForm } from '@/features/contact-form/ui/contact-form'
import { CopyEmail } from '@/features/copy-email/ui/copy-email'
import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { LocalTime } from './local-time'

const ROW = 'flex min-h-16 items-center justify-between gap-4 py-3'
const ROW_LINK =
	'group/row flex flex-1 items-center justify-between gap-4 transition-colors duration-(--dur-micro) hover:text-accent'
const ARROW =
	'text-accent transition-transform duration-(--dur-micro) ease-(--ease-responsive) group-hover/row:translate-x-[0.15em] group-hover/row:-translate-y-[0.15em]'

function ChannelText({ label, value }: { label: string; value: string }) {
	return (
		<span className="grid gap-1">
			<span className="label-mono text-fg-muted">{label}</span>
			<span className="break-all font-semibold text-[1.0625rem]">{value}</span>
		</span>
	)
}

/** Строка канала, ведущая наружу: вся строка — ссылка, стрелка справа. */
function ExternalRow({
	href,
	label,
	value,
	newTab
}: {
	href: string
	label: string
	value: string
	newTab: string
}) {
	return (
		<li className="border-border border-b">
			<a
				href={href}
				target="_blank"
				rel="noreferrer"
				className={cn(ROW, ROW_LINK)}
			>
				<ChannelText
					label={label}
					value={value}
				/>
				<span
					aria-hidden="true"
					className={ARROW}
				>
					↗
				</span>
				<span className="sr-only"> ({newTab})</span>
			</a>
		</li>
	)
}

/**
 * Финал: светлая секция после тёмных полос. Слева крупный призыв и каналы
 * строками, справа форма — главный путь, сообщение сразу приходит в Telegram.
 */
export function Contact() {
	const t = useTranslations()
	const newTab = t('actions.newTab')
	const linkedin = site.linkedin.replace(/^https:\/\/(www\.)?/, '')
	const github = site.github.replace(/^https:\/\//, '')

	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			data-scene="contact"
			className="scroll-mt-(--topbar-h) overflow-x-clip"
		>
			<div
				data-m="contact-block"
				className="px-4 pt-12 pb-20 sm:px-8 lg:px-10 lg:pt-16 lg:pb-24"
			>
				<div className="flex items-center gap-6">
					<SectionLabel index={5}>{t('contact.label')}</SectionLabel>
					<span
						aria-hidden="true"
						className="h-px flex-1 bg-fg"
					/>
					<LocalTime label={t('contact.time')} />
				</div>
				{/* На узком экране форма идёт сразу после призыва, каналы — последними. */}
				<div className="mt-2 grid gap-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-0">
					<div className="lg:col-span-5 lg:pr-12">
						<h2
							id="contact-title"
							className="display-type mt-10 text-[clamp(4rem,10vw,9rem)] leading-[0.84] lg:mt-14"
						>
							{t.rich('contact.cta', {
								...maskLineTags(),
								dot: chunks => <span className="text-accent">{chunks}</span>
							})}
						</h2>
						<p className="mt-10 max-w-[40ch] border-crimson border-l-2 pl-5 text-[1.0625rem] text-fg-muted leading-relaxed">
							{t('contact.lead')}
						</p>
					</div>
					<div
						data-m="contact-sheet"
						className="flex flex-col lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mt-14 lg:border-border lg:border-l lg:pl-12"
					>
						<ContactForm className="flex-1" />
					</div>
					<ul
						aria-label={t('contact.channels')}
						className="border-border border-t lg:col-span-5 lg:mt-12 lg:mr-12 lg:self-end"
					>
						<li className={cn(ROW, 'border-border border-b')}>
							<a
								href={`mailto:${site.email}`}
								className={ROW_LINK}
							>
								<ChannelText
									label={t('contact.email')}
									value={site.email}
								/>
							</a>
							<CopyEmail email={site.email} />
						</li>
						<ExternalRow
							href={site.telegram}
							label="Telegram"
							value={site.telegramHandle}
							newTab={newTab}
						/>
						<ExternalRow
							href={site.linkedin}
							label="LinkedIn"
							value={linkedin}
							newTab={newTab}
						/>
						<ExternalRow
							href={site.github}
							label="GitHub"
							value={github}
							newTab={newTab}
						/>
					</ul>
				</div>
			</div>
			<footer className="label-mono flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-border border-t px-4 py-6 text-fg-muted sm:px-8 lg:px-10">
				<span>{t('contact.copyright', { year: 2026 })}</span>
			</footer>
		</section>
	)
}
