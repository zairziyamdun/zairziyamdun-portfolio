# AGENTS.md

Сайт-портфолио «Personal System». Требования, арт-дирекция и запреты — [docs/BRIEF.md](docs/BRIEF.md); перед изменением дизайна или UX сверяйся с ним.

## Next.js

Это Next.js 16 с `cacheComponents` — API и соглашения отличаются от старых версий (например, `proxy.ts` вместо `middleware.ts`, `params` — Promise). Перед кодом читай документацию в `node_modules/next/dist/docs/`.

## Правила

- Архитектура — Feature-Sliced Design: `app → views → widgets → features → shared`, импорт только вниз, между слайсами одного слоя — нельзя.
- Любой видимый текст — через next-intl, сразу во всех трёх файлах `src/shared/i18n/messages/{ru,kk,en}.json`. `pnpm test` проверяет совпадение ключей.
- Цвета, длительности, easing — только через токены из `src/app/globals.css`. Новые цвета проверяй на контраст WCAG AA (текст ≥ 4.5:1).
- `--signal` — фирменный оранжевый для линий и точек; для текста и кнопок — `--accent`.
- Анимация и 3D подчиняются Experience Engine (`data-motion`, `data-webgl` и др. на `<html>`, стор `useExperience`). Тяжёлые 3D-модули грузятся только при включённом `webgl`.
- Контент только реальный: из резюме и от владельца. Не выдумывать проекты, цифры и метрики.
- Перед коммитом: `pnpm check` и `pnpm build`.
- Коммиты и PR — без `Co-Authored-By` и любой атрибуции ИИ.
