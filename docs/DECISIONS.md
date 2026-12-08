# Technical Decisions & Research

Версия **0.2** (05.12.2026). Ключевые решения и то, на чём они основаны. Последовательность работ — в [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md), требования — в [BRIEF.md](BRIEF.md).

Статусы: **Approved** — утверждено владельцем (бриф, AGENTS.md); **Proposed** — предлагается, ждёт утверждения; **Deferred** — отложено с условием возврата.

## 1. Источник истины

Задание на планирование (05.12.2026) в нескольких местах расходится с [BRIEF.md](BRIEF.md) v0.2 и [AGENTS.md](../AGENTS.md), утверждёнными в тот же день по итогам UX-ревью. План исходит из **брифа v0.2 и AGENTS.md**; расхождения вынесены в решения D-01…D-06 и требуют подтверждения.

| # | Задание | Бриф / репозиторий | Решение плана |
| --- | --- | --- | --- |
| D-01 | Entry Experience: экран выбора режима при первом визите | Отменён (§7): лишний шаг между посетителем и контентом | **Proposed:** не делать. Спецификация автомата сохранена в [EXPERIENCE_ENGINE.md §8](EXPERIENCE_ENGINE.md#8-entry-experience-отложено) на случай, если владелец вернёт |
| D-02 | Отдельные разделы Overview / Projects / Experience / Stack / About / Contact | Одна длинная главная с якорями + страницы кейсов (§4) | **Approved (бриф):** длинная главная; отдельные маршруты — только кейсы |
| D-03 | «Не использовать полный FSD» | FSD со слоем `views` обязателен, проверяется `/pre-pr-review` (ARCH-1) | **Approved (AGENTS.md):** FSD остаётся; новых уровней абстракции поверх него не вводим |
| D-04 | next-themes | Своя тема: `useSyncExternalStore` + ранний скрипт, общий с флагами Experience Engine | **Proposed:** next-themes не добавлять — второй ранний скрипт и второй источник `data-*` на `<html>` ради уже решённой задачи |
| D-05 | Локальный MDX + @next/mdx для кейсов | Тексты кейсов — в словарях `messages/{ru,kk,en}.json` | **Proposed:** MDX отложить до кейса «Как устроен этот сайт» (D-12). Нынешние кейсы — короткие структурированные поля; словари дают проверку ключей тестом и единый `t()` |
| D-06 | IBM Plex Sans / Onest | Onest + IBM Plex Mono уже подключены | **Proposed:** оставить Onest + Plex Mono; подтвердить глифы казахского (DS-004) |

## 2. Решения

### D-07 — Next.js 16 App Router, Cache Components, статический пререндер — Approved

Все страницы пререндерятся по `generateStaticParams` (3 локали × маршруты). Данных во время запроса нет, поэтому ничего не читает `cookies()`/`headers()` в рендере — это удержало бы страницы динамическими. Источник: `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md`, `.../guides/keeping-pages-static.md`.

### D-08 — next-intl, `kk` в коде, `/kz` в адресе — Approved

`lang="kk"` и `hreflang="kk"` — корректный ISO 639-1; префикс `/kz` привычнее посетителю. Реализовано в `src/shared/i18n/routing.ts`. Для `hreflang` и canonical — `alternates` в `generateMetadata` (I18N-002), источник: `.../api-reference/functions/generate-metadata.md` §alternates.

### D-09 — Тема и флаги Experience Engine — атрибуты `<html>` из одного раннего скрипта — Approved (реализовано)

Ранний скрипт в `<head>` ставит `data-theme` и `data-motion` до первой отрисовки, CSS читает атрибуты — нет вспышки темы и лишней анимации, клиентский JS для этого не нужен. Источник: `.../guides/preventing-flash-before-hydration.md`. Ограничение: логика скрипта дублирует резолвер — закрывается тестом паритета (EXP-006).

### D-10 — Zustand только для предпочтений Experience Engine — Approved

Предпочтения (`persist`, `skipHydration`, версия) отделены от возможностей системы, которые не сохраняются. Подробно — [EXPERIENCE_ENGINE.md](EXPERIENCE_ENGINE.md).

### D-11 — 3D Architecture Explorer: процедурная геометрия в R3F, без Blender-пайплайна в MVP 3D — Proposed

Четыре слоя — это плиты, рёбра и связи: примитивы `BoxGeometry`/`EdgesGeometry`/линии. Процедурная сцена:

- весит килобайты кода против сотен КБ GLB + декодера Draco/Meshopt;
- берёт цвета из CSS-токенов в рантайме — темы работают без двух наборов текстур;
- не требует Blender → glTF Transform в CI.

Пайплайн Blender → GLB → `gltf-transform optimize --compress meshopt` остаётся описанным ([MOTION_SPEC.md §6.6](MOTION_SPEC.md#66-пайплайн-ассетов)) и включается, только если понадобится форма, которую нельзя собрать из примитивов. Meshopt предпочтительнее Draco для такой сцены: декодер меньше и работает и для анимаций; сравнение — при появлении GLB (3D-009).

### D-12 — Lab не делаем; вместо него — кейс «Как устроен этот сайт» — Approved (бриф §4)

Кейс — первый кандидат на MDX (длинный текст, схемы, код). Post-MVP.

### D-13 — Motion: GSAP Timeline + ScrollTrigger для сцен главной, CSS для микровзаимодействий, `<ViewTransition>` для переходов — Superseded by D-22

- Владелец попросил студийную режиссуру: собственная хореография у каждой секции, встречное движение, кинетическая типографика, связанные со скроллом слои — «GSAP Timeline и ScrollTrigger». CSS-раскрытия по `IntersectionObserver` (v0.2) давали только пары «из состояния в состояние» и не умели таймлайн с перекрытиями, разбиение текста на буквы и скраб; `animation-timeline` не работал в Firefox.
- **GSAP 3.15** (с 3.13 все плагины бесплатны): `gsap`, `ScrollTrigger`, `SplitText` (маски, `aria`), `ScrambleTextPlugin`. Грузится отдельным чанком и только при `data-motion="on"`; в Essential не скачивается. Архитектура — [MOTION_SPEC.md §3](MOTION_SPEC.md#3-механика).
- **Lenis — нет**: плавный скролл подменил бы нативную прокрутку, а бриф требует естественного управления. ScrollTrigger работает поверх нативного скролла.
- Микровзаимодействия (hover, focus, ссылки) — CSS на токенах; переходы между маршрутами — React `<ViewTransition>`; смена темы — `document.startViewTransition`.
- Пакет `motion` установлен, но не используется — решение MOT-008 в силе.

### D-14 — Примитивы UI: нативные `popover` и `<dialog>` по умолчанию, Radix — точечно — Proposed

Меню настроек шапки и мобильный лист меню уже на `popover="auto"`: фокус, Esc, light dismiss даёт браузер. Command Palette — `cmdk` (уже в зависимостях, внутри использует `@radix-ui/react-dialog`). Отдельный `radix-ui` не добавляем, пока нет компонента, который нативно не решается (например, Tooltip с задержками). `lucide-react` — **Proposed: не добавлять**, набор своих иконок в `shared/ui/icons.tsx` закрывает потребность; вернуться, если иконок станет больше ~15.

### D-15 — Тесты: Vitest (есть) + Playwright + @axe-core/playwright + Lighthouse CI — Approved (задание)

E2E гоняются на прод-сборке (`next build && next start`), а не на `next dev`. Подробно — [QUALITY.md](QUALITY.md).

### D-16 — CSP без nonce — Proposed

Nonce требует динамического рендера и несовместим со статической оболочкой (`.../guides/content-security-policy.md` §Static vs Dynamic). Поэтому:

- сейчас — базовые заголовки через `headers()` в `next.config.ts`: `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (камера, микрофон, геолокация — запрещены), `frame-ancestors 'none'`;
- CSP с `script-src 'self' 'unsafe-inline'` как первый шаг; hash-based CSP через SRI в Next экспериментальна (там же, §Hash-based) — **требует проверки**, не основа архитектуры.

### D-17 — Деплой — Vercel, без бэкенда и аналитики по умолчанию — Proposed

Аналитика — только cookie-less (Vercel Web Analytics / Speed Insights) и только после согласия владельца (Open Question Q-05). Полевые Core Web Vitals без неё не собрать — тогда оценка по лабораторным замерам и CrUX, если домен попадёт в выборку.

### D-18 — Резюме PDF — статичные файлы от владельца — Proposed

`public/cv/zairziyamdun-cv-{ru,kk,en}.pdf`, без телефона и даты рождения (SEC-1). Генерация PDF из контента сайта — post-MVP: усложняет сборку ради экономии ручной работы три раза в год.

### D-19 — Линейные схемы вместо заглушек медиа — Approved (задание, 06.12.2026)

Штриховка с подписью «[скриншот]» выглядела как недоделка и показывала посетителю служебный текст. Пока реальных кадров нет, на их месте — схема модуля в стиле сайта (`shared/ui/schematic.tsx`: календарь, дашборд, каталог, фасад): линии 1 px, один crimson-акцент, `aria-hidden`. Схема — запасной вариант и после съёмки: если файла нет, остаётся она. Требования к съёмке — [MEDIA_REQUIREMENTS.md](MEDIA_REQUIREMENTS.md).

### D-20 — Язык, тема и анимация — одно меню в шапке — Approved (задание, 06.12.2026)

Три переключателя и пункт «Контакты» превращали шапку в панель инструментов. Теперь в шапке разделы, одна кнопка настроек (код языка + иконка) с `popover` и красная кнопка «Обсудим», ведущая к контактам. На мобильном всё это — в листе меню во весь экран.

### D-21 — Порядок главной: главный кейс сразу после обложки — Approved (задание, 06.12.2026)

Обложка → факты → главный кейс → другие проекты → возможности → опыт и стек → обо мне → контакты. Лучшее доказательство стоит первым после обещания; «Обо мне» — после того, как посетитель увидел работу. Подписи навигации совпадают с заголовками разделов. Внешний сайт помечен «Внешний сайт», кейс — «Кейс»: клик не должен удивлять.

## 3. Рекомендации по стеку

Принцип: сайт статический, контент меняется редко — каждая зависимость окупает свой вес, всё, что не нужно на первом экране, грузится по требованию ([BRIEF.md §12](BRIEF.md#12-инженерные-принципы)).

### Оставить

| Что | Почему |
| --- | --- |
| Next.js 16, App Router, статическая генерация | страницы готовы при сборке — скорость и SEO |
| React 19.3, **зафиксирован** | R3F 9.8 не поддерживает React ≥ 19.4 (FND-005) |
| TypeScript strict | slug и контент проверяются при сборке |
| Tailwind 4 + токены в CSS-переменных | темы без JS, единая система |
| next-intl, `/kz` в адресе, `kk` в коде | D-08 |
| Zustand + persist | ~1 KB, только настройки Experience Engine |
| Своя тема вместо next-themes | D-04 |
| Biome (обновить до 2.6), Vitest, pnpm | FND-004 |
| Onest + IBM Plex Mono | D-06, проверка глифов DS-004 |

### Добавить

| Что | Когда | Зачем |
| --- | --- | --- |
| Playwright + @axe-core/playwright | Phase 1 | сценарии и доступность на каждом PR |
| Lighthouse CI | до M2 | скорость и SEO |
| `next/image` (AVIF/WebP) | Phase 3b | визуалы кейсов |
| three + @react-three/fiber | Phase 6 | только динамически; drei — при реальной необходимости |
| cmdk (уже установлен) | Phase 7 | Command Palette |
| @next/mdx | Phase 7 | кейс «Как устроен этот сайт» |
| Vercel (+ Web Analytics без cookies — Q-05) | после M1 | превью на каждый PR |

### Не добавлять

| Что | Почему |
| --- | --- |
| shadcn/ui, полный Radix | нативные `popover`/`<dialog>` закрывают задачи; cmdk несёт нужный кусок Radix (D-14) |
| Lenis | подменяет нативную прокрутку; сцены не pinned и не перехватывают скролл (D-13) |
| `motion` | удалить, если к концу Phase 5 не понадобится (MOT-008) |
| Blender → GLB → Draco | процедурная сцена проще и легче (D-11) |
| CMS, база данных, бэкенд | контент меняется раз в несколько месяцев |
| lucide | свои иконки точнее попадают в стиль; вернуться, если иконок станет > 15 (D-14) |

## 4. Исследование

### Что проверено в этой сессии

| Что | Как | Результат |
| --- | --- | --- |
| Состояние репозитория | чтение кода, git log | Phases 1–3 в основном выполнены (см. [IMPLEMENTATION_PLAN.md §1](IMPLEMENTATION_PLAN.md#1-текущее-состояние)) |
| Документация Next.js 16.5 | `node_modules/next/dist/docs/` | view transitions, metadata `alternates`, `global-not-found` (экспериментальный), MDX, CSP |
| Версии пакетов | `pnpm view` по реестру npm | установленные next 16.5.0, react 19.3.1, next-intl 4.16.3, motion 15.0.1, zustand 5.1.0, cmdk 1.1.1 — последние; biome 2.4.2 → 2.6.10, tailwindcss 4.3.3 → 4.3.5 — отстают |
| Peer-зависимости 3D | `pnpm view … peerDependencies` | `@react-three/fiber` 9.8.2 требует `react >=19 <19.4`; drei 10.7.9 — `fiber ^9`; three 0.187.0 |
| Контраст токенов | расчёт по формуле WCAG | см. [DESIGN_SYSTEM.md §2](DESIGN_SYSTEM.md#2-цвет) — найдено нарушение `--accent` на `--surface` в светлой теме |

### Что не проверялось и требует проверки при реализации

По указанию владельца стек дальше не исследовался. Перед соответствующими задачами свериться с официальной документацией:

| Тема | Источник | Задача |
| --- | --- | --- |
| R3F: `frameloop="demand"`, `PerformanceMonitor`, dispose | https://r3f.docs.pmnd.rs/advanced/scaling-performance | 3D-003 |
| glTF Transform CLI, Meshopt vs Draco | https://gltf-transform.dev/cli | 3D-009 |
| Zustand persist: `version`, `migrate`, `skipHydration` | https://zustand.docs.pmnd.rs/integrations/persisting-store-data | EXP-003 |
| next-intl: alternate links, not-found в `[locale]` | https://next-intl.dev/docs/routing | I18N-002, I18N-004 |
| Playwright + axe | https://playwright.dev/docs/accessibility-testing | QA-001 |
| Lighthouse CI | https://github.com/GoogleChrome/lighthouse-ci | QA-006 |
| Motion: `LazyMotion`, `MotionConfig reducedMotion` | https://motion.dev/docs/react-reduced-motion | MOT-008 |
| cmdk API и доступность | https://github.com/pacocoursey/cmdk | EXT-001 |
| WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | QA-004 |
| Core Web Vitals | https://web.dev/articles/vitals | QA-006 |
| Глифы казахского в Onest и Plex Mono | файлы шрифтов из сборки | DS-004 |

### D-22 — Главная без анимации сцен — Superseded by D-24

- Владелец попросил убрать всю анимацию сайта. Сцены GSAP главной (`features/motion`), скрытие секций до их запуска, флаг `parallax` и пакет `gsap` удалены; заменяет D-13.
- Содержимое видно с первого кадра, без JS и без ожидания скрипта; разметка больше не несёт атрибутов `data-a`, `data-scene`, `data-bend`.
- Остальное движение (CSS-микровзаимодействия, `<ViewTransition>` между страницами, круговая смена темы, плавный скролл к якорям, робот на 404) выключено флагом `MOTION_ENABLED = false` в `features/experience-settings/model/experience.ts`: у всех посетителей Essential, выбор режима в меню скрыт. Код этих эффектов сохранён — анимация будет добавляться заново, начиная с этого флага.

### D-23 — Обложка по концепту владельца — Approved (владелец, 07.12.2026)

- Владелец прислал макет первого экрана и попросил повторить его с текстами, сильными для найма. Обложка — тёмная полоса (`--band-*`) в обеих темах; имя набрано широким гротеском Geologica (800, ось `SHRP` 100), а не узкой display-гарнитурой: у неё есть все казахские буквы, а у Unbounded — нет.
- Общие слова макета («Продуктовый подход», «Сложные бизнес-логики») заменены тремя фактами из резюме — значок стоит только рядом с проверяемой цифрой. Обещание: «Беру задачу от базы данных до интерфейса и довожу до релиза».
- Полоса фактов (`widgets/proof-strip`) удалена: её роль выполняют факты обложки, а место под обложкой заняла лента избранных проектов.
- Вместо координат Алматы — ссылки GitHub, LinkedIn и «Резюме PDF» (на узком экране — под кнопками). PDF лежит в `public/cv/`: телефон вырезан из файла редактированием PDF, а не закрашен; вторая кнопка обложки — «Написать мне».

### D-24 — Motion-система GSAP: Architectural Assembly — Approved (задание владельца, 08.12.2026)

- Владелец попросил вернуть движение студийного уровня с ориентиром на gsap.com, без редизайна: страница собирается из плоскостей и модулей. Заменяет D-22.
- **GSAP 3.15 + ScrollTrigger + `@gsap/react` (`useGSAP`)**; `gsap.matchMedia` для брейкпоинтов. Чанк грузится только при `data-motion="on"`. SplitText и ScrambleText не нужны: строки заголовков уже размечены словарём, а эффекты печати запрещены заданием.
- `MOTION_ENABLED = true`: по умолчанию Balanced, при `prefers-reduced-motion` без явного выбора — Essential; выбор режима снова в меню шапки и сохраняется.
- Lenis и pinning — нет: прокрутка нативная.
- Сцены и правила — [MOTION_SPEC.md](MOTION_SPEC.md#сцены-главной--architectural-assembly).
