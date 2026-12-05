"use client";

import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon, SystemIcon } from "@/shared/ui/icons";
import { setTheme, THEMES, useTheme } from "../model/theme";

const ICONS = { light: SunIcon, dark: MoonIcon, system: SystemIcon } as const;

export function ThemeSwitch() {
  const t = useTranslations("theme");
  const current = useTheme();

  return (
    <fieldset className="flex h-8 items-center rounded-md border border-border p-0.5">
      <legend className="sr-only">{t("label")}</legend>
      {THEMES.map((theme) => {
        const Icon = ICONS[theme];
        return (
          <label
            key={theme}
            title={t(theme)}
            className="grid h-full w-7 cursor-pointer place-items-center rounded-sm text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg has-checked:bg-surface has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name="theme"
              value={theme}
              checked={current === theme}
              onChange={() => setTheme(theme)}
              className="sr-only"
            />
            <Icon />
            <span className="sr-only">{t(theme)}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
