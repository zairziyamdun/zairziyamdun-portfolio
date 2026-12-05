"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { MenuIcon } from "@/shared/ui/icons";
import { SectionNav } from "@/widgets/sidebar/ui/section-nav";

const MENU_ID = "mobile-nav";

export function MobileNav() {
  const t = useTranslations("shell");
  const menu = useRef<HTMLDivElement>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget={MENU_ID}
        className="grid size-8 place-items-center rounded-md border border-border"
      >
        <MenuIcon />
        <span className="sr-only">{t("openMenu")}</span>
      </button>
      <div
        ref={menu}
        id={MENU_ID}
        popover="auto"
        className="fixed inset-auto top-[calc(var(--topbar-h)+8px)] left-4 m-0 w-[min(280px,calc(100vw-2rem))] rounded-lg border border-border bg-bg p-2 text-fg"
      >
        <nav aria-label={t("mainNav")}>
          <SectionNav onNavigate={() => menu.current?.hidePopover()} />
        </nav>
      </div>
    </div>
  );
}
