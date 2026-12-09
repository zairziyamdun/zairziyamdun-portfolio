# Personal System

Сайт-портфолио Заира Зиямдуна, Fullstack-разработчика. *From interface to infrastructure.*

Языки: казахский (`/kz`), русский (`/ru`), английский (`/en`). Темы: светлая (Daylight), тёмная (Graphite), системная.
Experience Engine — режимы Essential / Balanced / Immersive / Custom: уровень анимации и 3D выбирает посетитель, содержимое одинаково во всех режимах.

Требования и арт-дирекция — [docs/BRIEF.md](docs/BRIEF.md). Правила для агентов — [AGENTS.md](AGENTS.md).

## Стек

| Слой | Что |
| --- | --- |
| Фреймворк | Next.js 16 (App Router, Cache Components), React 19, TypeScript strict |
| Стили | Tailwind CSS 4, дизайн-токены в `src/app/globals.css` |
| i18n | next-intl, `kk` в адресе — `/kz` |
| Состояние | Zustand (только настройки Experience Engine) |
| Анимация | GSAP + ScrollTrigger (`@gsap/react`) — сцены главной, отдельный чанк только при включённом движении; CSS-микровзаимодействия и View Transitions; 3D — Three.js + React Three Fiber, только по запросу режима |
| Шрифты | Onest, IBM Plex Mono (кириллица с казахскими буквами) |
| Качество | Biome, Vitest, Playwright + axe |

## Команды

```bash
pnpm dev         # http://localhost:3000 → /ru
pnpm build       # прод-сборка
pnpm typecheck   # типы маршрутов + tsc
pnpm lint        # Biome
pnpm format      # Biome с автоисправлением (табы, без `;`, одинарные кавычки)
pnpm test        # Vitest
pnpm check       # typecheck + lint + test
pnpm test:e2e    # Playwright + axe на прод-сборке (порт 3100)
```

## Переменные окружения

Секреты — в `.env.local` локально и в настройках проекта на Vercel (Production и Preview), в репозиторий не попадают.

| Переменная | Зачем |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | базовый адрес сайта для metadata |
| `TELEGRAM_BOT_TOKEN` | токен бота формы связи от @BotFather |
| `TELEGRAM_CHAT_ID` | id чата, куда бот пишет заявки |

Как получить chat id: написать своему боту `/start`, открыть `https://api.telegram.org/bot<токен>/getUpdates` и взять `message.chat.id`. Без этих двух переменных форма отвечает ошибкой и предлагает почту.

## Структура

```
src/
  app/                Next.js: только маршруты и layout
  views/              страницы целиком (overview, project-case)
  widgets/            разделы главной (hero, work, capabilities, …) и шапка site-header
  features/           section-nav, theme-switch, locale-switch, experience-settings, motion, contact-form
  entities/           данные и карточки проектов и мест работы
  shared/             config, i18n (routing, messages), lib, ui, assets
  proxy.ts            выбор локали
```

Слои по Feature-Sliced Design: импорт только сверху вниз (`app → views → widgets → features → entities → shared`).
Слой `pages` назван `views`, чтобы не конфликтовать с Pages Router.
