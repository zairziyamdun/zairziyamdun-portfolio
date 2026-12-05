# AGENTS.md

Сайт-портфолио «Personal System»: Next.js 16 + React 19 + TypeScript, Tailwind 4, next-intl, Zustand, Biome, Vitest, pnpm, Node 22.

Этот файл — главный файл правил для агентов. `CLAUDE.md` только подключает его.

## Главное

- **Язык:** комментарии и документация — на русском; идентификаторы, коммиты и ветки — на английском.
- **Слои:** `app → views → widgets → features → entities → shared`, импорт только вниз.
- **После правок:** `pnpm check` (типы + Biome + Vitest); менялись конфиги, зависимости или маршруты — ещё `pnpm build`.
- **Код — источник истины:** если документация разошлась с кодом, она правится в том же коммите.
- **Объём задачи не расширять молча;** при неоднозначности — спросить.
- **Контент только реальный:** из резюме и от владельца. Не выдумывать проекты, цифры и метрики.

## Что читать

| Файл | Зачем |
| --- | --- |
| [docs/BRIEF.md](docs/BRIEF.md) | Концепция, арт-дирекция, Experience Engine, motion, запреты — перед любой правкой дизайна или UX |
| [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md) | Фазы, задачи с ID, критический путь; оттуда — ссылки на архитектуру, дизайн-систему, Experience Engine, motion и качество |
| [README.md](README.md) | Стек, команды, структура |
| `node_modules/next/dist/docs/` | Документация Next.js 16 — перед кодом на Next |

## Next.js

Это Next.js 16 с `cacheComponents`: `proxy.ts` вместо `middleware.ts`, `params` — Promise, страницы пререндерятся по `generateStaticParams`. Не полагайся на память о старых версиях — сверяйся с документацией выше.

## Код

- **Слои FSD:** между слайсами одного слоя импортировать нельзя (виджет не импортирует виджет). Нужен общий кусок — опусти его на слой ниже. Слой страниц называется `views`, чтобы не конфликтовать с Pages Router; `src/app` — только маршруты.
- **Цвет, длительности, easing — только токены** из `src/app/globals.css`. Нет токена — завести его там. Новый цвет текста проверить на контраст WCAG AA (≥ 4.5:1).
- **`--crimson`** — фирменный цвет для блоков и фона выделения; для текста и кнопок — `--accent` (на тёмном фоне он светлее, чтобы держать AA); тёмные полосы — `--band-*`.
- **Классы — через `cn()`** (`@/shared/lib/cn`), строки классов не конкатенировать.
- **Размеры — в `rem`**, `px` только для линий в 1 px.
- **Mobile-first:** база от 320px, брейкпоинты классами, без горизонтального скролла. Тач-цель ≥ 44px на тач-устройствах (`pointer-coarse:`).
- **Строки интерфейса:** ни одной в JSX — только `t()`, ключ сразу во все три словаря `src/shared/i18n/messages/{ru,kk,en}.json`. `pnpm test` сверяет ключи.
- **Состояния экрана:** у всего, что грузится, — загрузка, пусто и ошибка.
- **Experience Engine:** анимация и 3D подчиняются настройкам (`data-motion`, `data-webgl` и др. на `<html>`, стор `useExperience`). Тяжёлые 3D-модули грузятся только при включённом `webgl`; у каждой анимации есть вариант без движения.
- **Размер:** компонент больше 300–400 строк — делить. Компонент не объявлять внутри компонента.
- **`useEffect` — последнее средство:** только синхронизация с внешним миром (подписка, DOM, таймер) с очисткой. Производное состояние — вычислением при рендере.
- **Zustand:** читать стор через селектор, а не целиком.
- **Комментарий** — одно предложение про «почему», не про «что».
- **Безопасность:** `dangerouslySetInnerHTML` — только для статичной строки из кода или после санитайзера; не логировать персональные данные.
- **Формат** (Biome): табы, без `;`, одинарные кавычки, ширина 80, один атрибут на строку. `pnpm format` чинит.

## Тесты

- **Unit:** Vitest, файлы `*.test.ts` рядом с кодом в `__tests__/`. Чистая логика (расчёты, преобразования) выносится из компонентов и покрывается тестом.
- **E2E и доступность:** Playwright + axe, файлы `e2e/*.e2e.ts` (не `*.spec.ts` — их подхватил бы Vitest). Запуск на прод-сборке: `pnpm test:e2e`; первый раз — `pnpm exec playwright install chromium`. Тексты в тестах — из словарей, не строками.

## Git и PR

- **Ветки:** `main` — то, что на проде. Работа — в ветках `feat/*`, `fix/*`, `refactor/*`, `docs/*`, `chore/*`, от `main`.
- **В `main` не пушить.** Изменения попадают туда только через PR; перед пушем — `git pull`.
- **Коммиты** — простой английский, префикс и область: `feat(overview): …`, `fix(i18n): …`. Префиксы: `feat`, `fix`, `style`, `refactor`, `docs`, `test`, `chore`, `ci`, `perf`.
- **Без атрибуции ИИ:** без строк `Co-Authored-By` и подписей Claude — ни в коммитах, ни в PR.
- **Удаление и исправление** — разные коммиты; переформатирование — отдельным коммитом.
- **Пушить законченными кусками**, а не каждый коммит: каждый пуш запускает CI.
- **Перед PR** — скилл `/pre-pr-review`: ревью diff от `main`, проверки и отчёт `READY` / `READY WITH WARNINGS` / `BLOCKED` / `INCOMPLETE`. С `BLOCKED` PR не создаём; с `INCOMPLETE` — в описании PR, что не проверено. Хук спросит подтверждение, если отчёта для коммита нет.
- **CI** (`.github/workflows/ci.yml`) на каждый PR: `pnpm check`, `pnpm build` и `pnpm test:e2e` (Chromium); при падении e2e отчёт Playwright — в артефактах прогона. Локальная проверка CI не заменяет.

## Команды

```bash
pnpm dev         # http://localhost:3000 → /ru
pnpm build       # прод-сборка
pnpm typecheck   # типы маршрутов + tsc
pnpm lint        # Biome без правок
pnpm format      # Biome с автоисправлением
pnpm test        # Vitest
pnpm check       # typecheck + lint + test
pnpm test:e2e    # Playwright + axe на прод-сборке (порт 3100)
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
