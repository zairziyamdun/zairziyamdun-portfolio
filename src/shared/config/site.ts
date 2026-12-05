export const site = {
  github: "https://github.com/zairziyamdun",
  email: "zairziyamdun@gmail.com",
  telegram: "https://t.me/zair_zzz",
  /** Публичная версия резюме. Пока файла нет — кнопка не показывается. */
  cvUrl: null as string | null,
} as const;

export const sections = [
  { key: "overview", href: "/" },
  { key: "projects", href: "/projects" },
  { key: "experience", href: "/experience" },
  { key: "stack", href: "/stack" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export type SectionKey = (typeof sections)[number]["key"];
