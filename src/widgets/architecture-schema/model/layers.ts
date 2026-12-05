/** Технологии по слоям — из реального опыта (Circleburo, Akyl). */
export const layers = [
  {
    key: "interface",
    stack: [
      "React 19",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
    ],
  },
  {
    key: "application",
    stack: ["NestJS", "Express", "REST · OpenAPI", "WebSocket"],
  },
  {
    key: "services",
    stack: ["JWT · 2FA", "RBAC · ABAC", "Supabase Auth", "Telegram Bot API"],
  },
  {
    key: "data",
    stack: ["PostgreSQL", "Prisma", "Redis", "Supabase Storage"],
  },
] as const;
