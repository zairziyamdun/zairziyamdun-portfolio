# Architecture

Версия **0.1** (05.12.2026). Как устроено приложение: маршруты, слои, границы сервера и клиента, контент, безопасность. Правила кода — [AGENTS.md](../AGENTS.md), решения — [DECISIONS.md](DECISIONS.md), Experience Engine — [EXPERIENCE_ENGINE.md](EXPERIENCE_ENGINE.md).

## 1. Принципы

1. **Сервер по умолчанию.** Компонент становится клиентским, только если ему нужны состояние, эффекты или API браузера. Root layout и страницы — серверные.
2. **Базовое портфолио работает без клиентских улучшений.** Весь контент — в HTML статической сборки; без JS не работают только переключатели (тема, язык через ссылки работает), панель настроек, якорная подсветка и 3D.
3. **Улучшения изолированы.** Каждое визуальное улучшение — отдельный клиентский остров, который монтируется условно и не влияет на разметку контента.
4. **Без лишних слоёв.** FSD задаёт направление зависимостей; внутри слайса — только нужные сегменты (`ui`, `model`, `lib`).

## 2. Маршруты

```
src/app/
  [locale]/
    layout.tsx                 html, шрифты, ранний скрипт, оболочка (SiteHeader, main)
    page.tsx                   главная → views/overview
    not-found.tsx              404 внутри оболочки, локализован          (I18N-004)
    error.tsx                  граница ошибки рендера, клиентская         (I18N-004)
    [...rest]/page.tsx         неизвестный путь внутри локали → notFound() (I18N-004)
    projects/[slug]/page.tsx   кейс → views/project-case
    opengraph-image.tsx        OG-картинка главной по локали               (I18N-006, post-MVP)
  sitemap.ts                   все локали × маршруты, alternates           (I18N-003)
  robots.ts                                                                (I18N-003)
  icon.svg / apple-icon.png    монограмма                                  (UI-001)
src/proxy.ts                   next-intl: / → /ru (или по Accept-Language), /kk → /kz; неизвестный кейс → 404
public/cv/                     zairziyamdun-cv-{ru,kk,en}.pdf              (CNT-003)
```

| URL | Что | Поведение при ошибке |
| --- | --- | --- |
| `/` | редирект proxy на локаль | — |
| `/{ru,kz,en}` | главная, якоря `#work` … `#contact` | — |
| `/{locale}/projects` | все проекты; сюда ведёт пункт «Проекты» шапки (`sectionPages` в `shared/config/site.ts`) | — |
| `/{locale}/projects/{slug}` | кейс | неизвестный slug отсекает `proxy.ts` (`isUnknownCasePath`) и переписывает на `[...rest]`: с `cacheComponents` оболочка кейса ушла бы со статусом 200 раньше `notFound()` |
| `/{locale}/что-угодно` | — | `[...rest]` → `notFound()` (локализованная 404 в оболочке) |
| `/de/...` (неизвестная локаль) | — | proxy перенаправляет на локаль по умолчанию с тем же путём; если путь не совпал — 404 |
| `/cv/*.pdf` | статичный файл | 404 Next |

**Metadata.** `generateMetadata` в layout и на кейсе: `title`, `description`, `alternates.canonical`, `alternates.languages` (`ru`, `kk`, `en`, `x-default` → `/ru`), `openGraph` (`locale`, `alternateLocale`). Базовый адрес — `metadataBase` из `NEXT_PUBLIC_SITE_URL` (публичная переменная, не секрет). Построение metadata — чистая функция в `shared/lib/metadata.ts` с unit-тестом.

## 3. Слои

```
app → views → widgets → features → entities → shared
```

| Слой | Ответственность | Сейчас |
| --- | --- | --- |
| `app` | маршруты, layout, metadata, файлы-конвенции Next | `[locale]`, `projects/[slug]` |
| `views` | страница целиком: порядок блоков | `overview`, `projects`, `project-case` |
| `widgets` | самостоятельные блоки страницы и оболочки | `hero`, `work`, `project-list`, `capabilities`, `experience`, `about`, `contact`, `site-header`, `lost-robot` |
| `features` | действие пользователя | `section-nav`, `theme-switch`, `locale-switch`, `experience-settings`, `copy-email`, `contact-form` |
| `entities` | данные предметной области и их отображение | `project`, `job` |
| `shared` | без предметной области: i18n, config, lib, ui, assets | — |

Новые слайсы по плану:

| Слайс | Слой | Задача |
| --- | --- | --- |
| `architecture-explorer` | `widgets` | 3D-001…: сцена + HTML-контролы; статичная схема переезжает внутрь как fallback |
| `command-palette` | `features` | EXT-001 |
| `experience` (модель движка) | `shared/experience` | EXP-001: резолвер и возможности нужны и фичам, и виджетам (3D), поэтому модель опускается в `shared`; UI панели остаётся в `features/experience-settings` |

**Публичный API слайса** — прямые импорты файлов (`@/widgets/hero/ui/hero`), без `index.ts`-реэкспортов: так tree-shaking и границы клиент/сервер видны в пути. Это текущая конвенция репозитория.

## 4. Граница сервера и клиента

| Клиентский остров | Зачем клиент | Вес |
| --- | --- | --- |
| `ExperienceSync` | подписки на `matchMedia`, перенос флагов на `<html>` | малый |
| `ExperienceModes` | выбор режима анимации | малый |
| `PrefsMenu`, `MobileNav` | меню настроек и лист меню на `popover` | малый |
| `ThemeSwitch`, `LocaleSwitch` | клики, `useSyncExternalStore` | малый |
| `SectionNav` (`useActiveSection`) | IntersectionObserver | малый |
| `ArchitectureExplorerScene` | WebGL | большой, `next/dynamic` + условие `webgl` |
| `CommandPalette` | клавиатура, поиск | средний, загрузка по первому Ctrl/Cmd+K или клику |

Правила:

- Провайдеры — только `NextIntlClientProvider` в layout. Стор Zustand — модульный синглтон, провайдер не нужен.
- Клиентским компонентам не передаются целые словари: `NextIntlClientProvider` получает сообщения; при росте словарей — передавать только нужные пространства (PERF-задача QA-007).
- Тяжёлые модули (`three`, `@react-three/*`, `cmdk`) импортируются только динамически; это проверяется анализом бандла (QA-007).

## 5. Состояние

| Состояние | Владелец | Где живёт | Сохраняется |
| --- | --- | --- | --- |
| Тема | `features/theme-switch` | `localStorage['ps-theme']` + `data-theme` | да |
| Предпочтения Experience Engine | `shared/experience` | Zustand persist `ps-experience` | да, с версией |
| Возможности системы | `shared/experience` | вычисляются в рантайме | нет |
| Условия сцены (видимость, context loss) | `widgets/architecture-explorer` | локально в компоненте | нет |
| Активный блок главной | `features/section-nav` | хук | нет |
| Выбранный слой в Explorer | `widgets/architecture-explorer` | состояние компонента; опционально `?layer=` | нет |
| Локаль | URL | — | — |

## 6. Ошибки и загрузка

- Контент статичен — `loading.tsx` для страниц не нужен.
- `error.tsx` в `[locale]` ловит ошибку рендера, показывает сообщение и ссылку на главную.
- 3D-сцена: собственная `ErrorBoundary` + `Suspense`. Загрузка — статичная схема остаётся на месте до готовности сцены (нет пустого места и скачка вёрстки), ошибка или потеря контекста → статичная схема и строка-пояснение. Подробно — [MOTION_SPEC.md §6](MOTION_SPEC.md#6-architecture-explorer).
- Command Palette: пустой результат поиска — строка «ничего не найдено» из словаря.

## 7. Контент

### Где что хранится

| Данные | Формат | Почему |
| --- | --- | --- |
| Неязыковые факты: slug, название, ссылки, период, стек | TypeScript (`entities/*/model`) с `as const satisfies` | типы выводятся из данных, slug — литеральный тип |
| Тексты интерфейса и контента | JSON-словари `shared/i18n/messages/{ru,kk,en}.json` | `t()`, единая проверка ключей тестом |
| Контакты, ссылка на резюме | `shared/config/site.ts` | одна точка правды |
| Длинные статьи (кейс «Как устроен этот сайт») | MDX, `content/{locale}/*.mdx` — post-MVP | разметка и компоненты внутри текста |
| PDF резюме | `public/cv/` | статичная раздача |

### Модель

```ts
// entities/project/model — v2 (CNT-005)
{ slug, name, url, period: { start, end }, stack: readonly string[],
  visual: { src: StaticImageData | string, kind: 'screenshot' | 'diagram' } }
// тексты: projects.<slug>.{ type, summary, role, context, visualAlt,
//   decisions.<key>.{ title, problem, solution, tradeoff }, result }

// entities/job/model
{ key, company, url | null, period, project: ProjectSlug | null }
// тексты: jobs.<key>.{ role, points.* }

// widgets/stack-list/model — группы без уровней владения
// widgets/architecture-schema/model — слои: key, stack, caseSlug
// shared/config/site — github, email, telegram, cvUrl по локали, timezone
```

Изменения модели в плане:

- `job.project` и `layer.caseSlug` типизировать как `ProjectSlug` вместо `string` (CNT-001) — опечатка ловится компилятором.
- `site.cvUrl` → `cv: Record<Locale, string> | null` (CNT-003).

### Валидация

Тесты Vitest (CNT-002):

- ключи всех трёх словарей совпадают (есть: `shared/i18n/__tests__/messages.test.ts`);
- slug проектов уникальны и соответствуют `^[a-z0-9-]+$`;
- у каждого проекта есть обязательные ключи `projects.<slug>.*` во всех словарях;
- ссылки `job.project` и `layer.caseSlug` указывают на существующие проекты;
- пустые строки в словарях запрещены.

Отсутствующий перевод — ошибка теста, а не тихий fallback: на проде все три языка полные. `getMessageFallback` next-intl в рантайме возвращает ключ, но до прода такое не доходит.

### Реальность контента

Только из резюме и от владельца (CONTENT-1). Кейсы коммерческих проектов — NDA-безопасно: задача, роль, решения, без данных клиентов и без придуманных метрик. Placeholder-тексты в коммитах запрещены — задача, для которой нет контента, ждёт владельца (Q-01).

## 8. Ассеты

```
src/shared/assets/   изображения, импортируемые в код (next/image, статичный import)
public/cv/           PDF резюме
public/3d/           GLB — только если появятся (D-11)
```

Шрифты — `next/font/google`, самохостинг при сборке, `display: swap`, подмножества `latin`, `cyrillic`, `cyrillic-ext`.

## 9. Безопасность и приватность

| Тема | Решение |
| --- | --- |
| Заголовки и CSP | [DECISIONS.md D-16](DECISIONS.md#d-16--csp-без-nonce--proposed), задача DEP-003 |
| Внешние ссылки | `target="_blank"` + `rel="noreferrer"` (уже так) |
| `dangerouslySetInnerHTML` | только ранний скрипт — статичная строка из кода |
| MDX | только локальные файлы из репозитория, без удалённого MDX |
| Переменные окружения | публичная `NEXT_PUBLIC_SITE_URL`; секреты формы связи `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — только на сервере ([D-25](DECISIONS.md#d-25--форма-связи-через-telegram-бота--approved-владелец-09122026)) |
| Сторонние скрипты | нет; аналитика — только по Q-05 |
| `localStorage` | только тема и предпочтения Experience Engine; без персональных данных; ошибки доступа (приватный режим) глотаются, сайт работает |
| Персональные данные | дата рождения не публикуется; телефон — только в резюме PDF, с согласия владельца (SEC-1, D-26) |
| Зависимости | `pnpm audit --prod` в CI как предупреждение (QA-008), Dependabot — по желанию владельца |
