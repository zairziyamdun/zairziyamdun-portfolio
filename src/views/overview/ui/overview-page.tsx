import { useTranslations } from "next-intl";
import { site } from "@/shared/config/site";
import { Link } from "@/shared/i18n/navigation";
import { ArrowIcon } from "@/shared/ui/icons";
import { ArchitectureSchema } from "@/widgets/architecture-schema/ui/architecture-schema";

export function OverviewPage() {
  const t = useTranslations("overview");

  return (
    <div className="grid gap-12 px-4 py-10 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-16">
      <section aria-labelledby="identity" className="lg:col-span-7 lg:pr-8">
        <p className="label-mono text-fg-muted">{t("eyebrow")}</p>
        <h1
          id="identity"
          className="mt-6 text-5xl font-medium tracking-[-0.03em] text-balance sm:text-6xl xl:text-[5.5rem] xl:leading-[0.95]"
        >
          {t("name")}
        </h1>
        <p className="mt-6 text-2xl tracking-[-0.01em] text-balance sm:text-3xl">
          {t("tagline")}
        </p>
        <p className="mt-6 max-w-[60ch] text-pretty text-fg-muted">
          {t("summary")}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-3 rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity duration-(--dur-fast) hover:opacity-90"
          >
            {t("viewProjects")}
            <ArrowIcon />
          </Link>
          {site.cvUrl ? (
            <a
              href={site.cvUrl}
              download
              className="inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors duration-(--dur-fast) hover:bg-surface"
            >
              {t("downloadCv")}
            </a>
          ) : null}
        </div>
      </section>

      <div className="lg:col-span-5">
        <ArchitectureSchema />
      </div>
    </div>
  );
}
