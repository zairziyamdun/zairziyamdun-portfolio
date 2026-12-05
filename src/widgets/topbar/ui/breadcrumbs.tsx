"use client";

import { useTranslations } from "next-intl";
import { sections } from "@/shared/config/site";
import { usePathname } from "@/shared/i18n/navigation";
import { isActivePath } from "@/shared/lib/is-active-path";

export function Breadcrumbs() {
  const t = useTranslations();
  const pathname = usePathname();
  const section =
    [...sections].reverse().find(({ href }) => isActivePath(pathname, href)) ??
    sections[0];

  return (
    <nav
      aria-label={t("shell.breadcrumbs")}
      className="hidden min-w-0 sm:block"
    >
      <ol className="label-mono flex items-center gap-2 text-fg-muted">
        <li>{t("shell.system")}</li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="truncate text-fg">
          {t(`nav.${section.key}`)}
        </li>
      </ol>
    </nav>
  );
}
