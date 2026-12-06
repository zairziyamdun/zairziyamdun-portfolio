import { useTranslations } from 'next-intl'
import { findProject } from '@/entities/project/model/projects'
import { Link } from '@/shared/i18n/navigation'
import { maskLineTags } from '@/shared/ui/mask-lines'
import { SectionLabel } from '@/shared/ui/section-label'
import { capabilities } from '../model/capabilities'

const PROOF_LINK =
	'u-link pb-0.5 text-accent transition-colors duration-(--dur-micro) hover:text-fg pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center'

/** Доказательство строки: кейс — ссылкой на его страницу, этот сайт — подписью. */
function Proof({ slug }: { slug: string }) {
	const t = useTranslations('capabilities')
	const project = findProject(slug)
	if (!project) return <span>{t('thisSite')}</span>
	return (
		<Link
			href={`/projects/${project.slug}`}
			className={PROOF_LINK}
		>
			{project.name} →
		</Link>
	)
}

/**
 * Возможности: красная плоскость с заголовком держится слева, пока справа
 * идут строки — сначала польза для клиента, ниже технологии и где сделано.
 */
export function Capabilities() {
	const t = useTranslations('capabilities')
	const nav = useTranslations('nav')

	return (
		<section
			id="capabilities"
			aria-labelledby="capabilities-title"
			data-scene="capabilities"
			className="scroll-mt-(--topbar-h) overflow-x-clip px-4 pb-16 sm:px-8 lg:px-10 lg:pb-24"
		>
			<div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
				<div className="lg:col-span-4">
					<div
						data-a="block"
						className="relative text-crimson-fg lg:sticky lg:top-[calc(var(--topbar-h)+1.5rem)]"
					>
						<div
							aria-hidden="true"
							data-a="surface"
							className="absolute inset-0 bg-crimson"
						/>
						<div className="relative flex min-h-[19rem] flex-col p-6 sm:p-8 lg:min-h-[26rem]">
							<div data-a="label">
								<SectionLabel
									index={2}
									accentClassName="text-crimson-fg"
								>
									{nav('capabilities')}
								</SectionLabel>
							</div>
							<h2
								id="capabilities-title"
								data-a="title"
								className="display-type mt-6 text-[clamp(3.5rem,9vw,5.5rem)] leading-[0.86]"
							>
								{t.rich('title', maskLineTags())}
							</h2>
							<div className="mt-auto flex items-end justify-between gap-6 pt-10">
								<p
									data-a="lead"
									className="max-w-[34ch] text-base leading-snug"
								>
									{t('lead')}
								</p>
								<span
									aria-hidden="true"
									data-a="arrow"
									className="text-[3rem] leading-none font-light"
								>
									↘
								</span>
							</div>
						</div>
					</div>
				</div>
				<ol className="border-border border-b lg:col-span-8">
					{capabilities.map(({ key, tech, proof }, index) => (
						<li
							key={key}
							data-a="row"
							className="group relative grid gap-3 py-7 md:grid-cols-[3rem_1fr_1fr] md:gap-x-8 lg:py-8"
						>
							<span
								aria-hidden="true"
								data-a="row-rule"
								className="absolute inset-x-0 top-0 h-px bg-border"
							/>
							<span
								aria-hidden="true"
								className="absolute top-7 left-0 h-8 w-1 origin-top scale-y-0 bg-crimson transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:scale-y-100 lg:top-8"
							/>
							<span
								aria-hidden="true"
								data-a="row-index"
								className="label-mono pt-2 text-accent"
							>
								{String(index + 1).padStart(2, '0')}
							</span>
							<h3
								data-a="row-name"
								className="font-semibold text-[1.625rem] leading-tight lg:text-[1.875rem]"
							>
								{/* Сдвиг при наведении — на вложенном слое: CSS-переход не спорит с GSAP. */}
								<span className="block transition-transform duration-(--dur-ui) ease-(--ease-precision) group-hover:translate-x-3">
									{t(`items.${key}.name`)}
								</span>
							</h3>
							<div
								data-a="row-value"
								className="md:pt-1"
							>
								<p className="text-base leading-relaxed">
									{t(`items.${key}.value`)}
								</p>
								<dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-[0.8125rem]">
									<dt className="text-fg-muted uppercase">{t('tech')}</dt>
									<dd>{tech.join(' · ')}</dd>
									{/* На тач-экране ссылки выше строки (цель 44px), подпись центруется по ним. */}
									<dt className="text-fg-muted uppercase pointer-coarse:flex pointer-coarse:items-center">
										{t('proof')}
									</dt>
									<dd className="flex flex-wrap gap-x-4">
										{proof.map(slug => (
											<Proof
												key={slug}
												slug={slug}
											/>
										))}
									</dd>
								</dl>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}
