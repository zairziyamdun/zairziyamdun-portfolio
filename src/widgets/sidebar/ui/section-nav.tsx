"use client";

import { useTranslations } from "next-intl";
import { sections } from "@/shared/config/site";
import { Link, usePathname } from "@/shared/i18n/navigation";
import { isActivePath } from "@/shared/lib/is-active-path";

export function SectionNav({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <ul className="grid gap-px">
      {sections.map(({ key, href }, index) => {
        const active = isActivePath(pathname, href);
        return (
          <li key={key}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className="group relative flex h-9 items-center gap-3 rounded-sm px-3 text-sm text-fg-muted transition-colors duration-(--dur-fast) hover:bg-surface hover:text-fg aria-[current=page]:bg-surface aria-[current=page]:text-fg"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-2 left-0 w-0.5 bg-signal opacity-0 transition-opacity duration-(--dur-fast) group-aria-[current=page]:opacity-100"
              />
              <span aria-hidden="true" className="label-mono w-5 text-fg-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              {t(key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
