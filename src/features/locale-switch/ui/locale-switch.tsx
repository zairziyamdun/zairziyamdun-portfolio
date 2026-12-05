"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/shared/i18n/navigation";
import { routing } from "@/shared/i18n/routing";

const LABELS = { kk: "KZ", ru: "RU", en: "EN" } as const;
const NAMES = { kk: "Қазақша", ru: "Русский", en: "English" } as const;

export function LocaleSwitch() {
  const t = useTranslations("locale");
  const pathname = usePathname();
  const active = useLocale();

  return (
    <nav aria-label={t("label")} className="flex items-center gap-0.5">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          hrefLang={locale}
          title={NAMES[locale]}
          aria-current={locale === active ? "true" : undefined}
          className="label-mono grid h-8 min-w-8 place-items-center rounded-sm px-1.5 text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg aria-[current]:text-fg aria-[current]:underline aria-[current]:decoration-signal aria-[current]:decoration-2 aria-[current]:underline-offset-6"
        >
          {LABELS[locale]}
        </Link>
      ))}
    </nav>
  );
}
