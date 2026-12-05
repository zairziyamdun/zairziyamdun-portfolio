import { defineRouting } from "next-intl/routing";

/**
 * `kk` — ISO-код казахского (для lang и hreflang), в адресе — привычный `/kz`.
 */
export const routing = defineRouting({
  locales: ["ru", "kk", "en"],
  defaultLocale: "ru",
  localePrefix: {
    mode: "always",
    prefixes: { kk: "/kz" },
  },
});

export type Locale = (typeof routing.locales)[number];
