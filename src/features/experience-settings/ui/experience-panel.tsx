"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { SlidersIcon } from "@/shared/ui/icons";
import { FLAGS, MODES, useExperience } from "../model/experience";

const PANEL_ID = "experience-panel";

export function ExperiencePanel() {
  const t = useTranslations("experience");
  const { mode, flags, setMode, setFlag } = useExperience();
  const reducedMotion = useReducedMotion();

  return (
    <>
      <button
        type="button"
        popoverTarget={PANEL_ID}
        className="flex h-8 items-center gap-2 rounded-md border border-border px-2.5 text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg"
      >
        <SlidersIcon />
        <span className="label-mono hidden sm:inline">
          {t(`modes.${mode}.name`)}
        </span>
        <span className="sr-only">{t("label")}</span>
      </button>

      <div
        id={PANEL_ID}
        popover="auto"
        role="dialog"
        aria-label={t("label")}
        className="fixed inset-auto top-[calc(var(--topbar-h)+8px)] right-4 m-0 max-h-[calc(100dvh-var(--topbar-h)-16px)] w-[min(360px,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-border bg-bg p-0 text-fg shadow-[0_12px_32px_-16px_rgb(0_0_0/0.35)]"
      >
        <div className="border-b border-border p-4">
          <p className="label-mono text-fg-muted">{t("label")}</p>
          <p className="mt-2 text-lg font-medium leading-snug">{t("title")}</p>
          <p className="mt-1 text-sm text-fg-muted">{t("description")}</p>
          {reducedMotion ? (
            <p className="mt-2 text-sm text-fg-muted">{t("reducedMotion")}</p>
          ) : null}
        </div>

        <fieldset className="grid gap-px border-b border-border bg-border">
          <legend className="sr-only">{t("label")}</legend>
          {MODES.map((value) => (
            <label
              key={value}
              className="flex cursor-pointer gap-3 bg-bg px-4 py-3 transition-colors duration-(--dur-fast) hover:bg-surface has-checked:bg-surface has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="experience-mode"
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
                className="mt-1 size-3.5 accent-(--accent)"
              />
              <span>
                <span className="block text-sm font-medium">
                  {t(`modes.${value}.name`)}
                </span>
                <span className="block text-sm text-fg-muted">
                  {t(`modes.${value}.description`)}
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        <fieldset className="p-4">
          <legend className="label-mono px-0 pt-4 text-fg-muted">
            {t("modes.custom.name")}
          </legend>
          <div className="mt-2 grid gap-2">
            {FLAGS.map((flag) => (
              <label
                key={flag}
                className="flex cursor-pointer items-center justify-between gap-4 text-sm"
              >
                {t(`flags.${flag}`)}
                <input
                  type="checkbox"
                  role="switch"
                  aria-checked={flags[flag]}
                  checked={flags[flag]}
                  onChange={(event) => setFlag(flag, event.target.checked)}
                  className="size-4 accent-(--accent)"
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}
