import { useTranslations } from "next-intl";
import type { SectionKey } from "@/shared/config/site";

export function SectionStubPage({ section }: { section: SectionKey }) {
  const t = useTranslations();

  return (
    <div className="px-4 py-10 lg:px-10 lg:py-16">
      <h1 className="text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
        {t(`nav.${section}`)}
      </h1>
      <p className="mt-4 text-fg-muted">{t("stub.text")}</p>
    </div>
  );
}
