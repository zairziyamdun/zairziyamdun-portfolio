import { useTranslations } from "next-intl";
import { layers } from "../model/layers";

/**
 * Статичная версия Architecture Explorer: работает без JS и WebGL
 * и остаётся основой, поверх которой позже ляжет 3D-сцена.
 */
export function ArchitectureSchema() {
  const t = useTranslations("overview.architecture");

  return (
    <figure className="rounded-lg border border-border">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-border px-4 py-3">
        <span className="label-mono">{t("title")}</span>
        <span className="text-right text-sm text-fg-muted">{t("caption")}</span>
      </figcaption>

      <ol className="relative grid gap-3 p-4 pl-10">
        <span
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-5 w-px bg-signal"
        />
        {layers.map(({ key, stack }, index) => (
          <li
            key={key}
            className="relative rounded-md border border-border bg-surface p-4"
          >
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-[22px] size-2 -translate-y-1/2 border border-signal bg-bg"
            />
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-medium">{t(`layers.${key}.name`)}</h3>
              <span aria-hidden="true" className="label-mono text-fg-muted">
                L{index + 1}
              </span>
            </div>
            <p className="mt-1 text-sm text-fg-muted">
              {t(`layers.${key}.description`)}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
              {stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
