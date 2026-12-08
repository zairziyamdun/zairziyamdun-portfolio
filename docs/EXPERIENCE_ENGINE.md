# Experience Engine

Версия **0.1** (05.12.2026). Спецификация модуля, который решает, какие визуальные улучшения включены. Требования — [BRIEF.md §7](BRIEF.md#7-experience-engine). Анимации, которыми он управляет, — [MOTION_SPEC.md](MOTION_SPEC.md).

## 1. Текущее состояние и что меняется

Сейчас (`features/experience-settings/model/experience.ts`): стор хранит `mode`, `flags`, `configured`; reduced-motion учитывается только как значение по умолчанию; возможности устройства (WebGL, указатель) не учитываются; итоговые флаги = сохранённые флаги.

**`MOTION_ENABLED`** — рубильник всей анимации (DECISIONS D-24, сейчас `true`). При `false` ранний скрипт и `ExperienceSync` ставят всем Essential независимо от сохранённого выбора, а выбор режима в меню шапки скрыт; сохранённые настройки не стираются. Сцены главной читают не стор, а `data-motion` на `<html>` (`shared/lib/use-html-flag.ts`): его ставит ранний скрипт до первой отрисовки, и смена режима применяется без перезагрузки.

Цель: разделить **что хочет посетитель** (сохраняется) и **что может устройство** (вычисляется), а итог получать чистой функцией `resolveExperience`. Иначе первая же сцена 3D включится на устройстве без WebGL, а сохранённое «webgl: false» после потери контекста останется навсегда.

## 2. Схема

```
            сохраняется                          не сохраняется
  ┌──────────────────────────┐        ┌──────────────────────────────┐
  │ ExperiencePreferences    │        │ SystemCapabilities           │
  │ version, mode,           │        │ reducedMotion, webgl,        │
  │ custom: Flags,           │        │ finePointer, hover,          │
  │ configured               │        │ wideViewport, storage        │
  └────────────┬─────────────┘        └───────────────┬──────────────┘
               │  Zustand persist                     │ matchMedia, probe
               ▼                                      ▼
          ┌──────────────────────────────────────────────────┐
          │ resolveExperience(prefs, caps) — чистая функция   │
          │ PRESETS[mode] | custom → ограничения caps         │
          └───────────────────────┬──────────────────────────┘
                                  ▼
                       ResolvedExperience
              { motion, transitions, webgl, cursor,
                reasons: Partial<Record<Flag, Reason>> }
                 │                          │
       ExperienceSync                  useResolvedExperience(flag)
   data-* на <html> → CSS            клиентские острова (3D, курсор)
                                              │
                                   RuntimeConditions (локально в сцене):
                                   pageVisible, inViewport, contextLost
```

## 3. Типы

```ts
// shared/experience/model/types.ts
type Flag = 'motion' | 'transitions' | 'webgl' | 'cursor'
type Flags = Record<Flag, boolean>
type Mode = 'essential' | 'balanced' | 'immersive' | 'custom'

interface ExperiencePreferences {
  mode: Mode
  custom: Flags          // используются только при mode === 'custom'
  configured: boolean    // посетитель выбирал сам
}

interface SystemCapabilities {
  reducedMotion: boolean // prefers-reduced-motion: reduce
  webgl: boolean         // пробный getContext('webgl2') || 'webgl'
  finePointer: boolean   // (pointer: fine)
  hover: boolean         // (hover: hover)
  wideViewport: boolean  // (min-width: 48rem)
}

type Reason = 'unsupported' | 'reducedMotion' | 'coarsePointer' | 'narrowViewport'

interface ResolvedExperience extends Flags {
  reasons: Partial<Record<Flag, Reason>> // почему флаг выключен вопреки желанию
}
```

`reasons` нужен панели: «3D недоступно на этом устройстве» вместо молча неработающего переключателя.

`RuntimeConditions` (видимость вкладки, сцены во viewport, потеря контекста) в резолвер **не входят**: они меняются десятки раз за сессию, касаются одной сцены и не должны перерисовывать всё приложение. Сцена учитывает их сама ([MOTION_SPEC.md §6.4](MOTION_SPEC.md#64-жизненный-цикл-сцены)).

## 4. Правила приоритета

Применяются сверху вниз; первое сработавшее правило выключает флаг.

| # | Условие | Флаги | Причина | Можно ли переопределить |
| --- | --- | --- | --- | --- |
| 1 | WebGL недоступен | `webgl` off | `unsupported` | нет |
| 2 | Узкий viewport (< 48rem) | `webgl` off | `narrowViewport` | нет |
| 3 | Грубый указатель или нет hover | `cursor` off | `coarsePointer` | нет |
| 4 | `reducedMotion` и посетитель **не выбирал** режим | режим по умолчанию = Essential | `reducedMotion` | да — явным выбором |
| 5 | `reducedMotion` и посетитель **выбрал** Balanced/Immersive/Custom | `cursor` off; `motion`, `transitions`, `webgl` — как выбрано; signature-анимации — в укороченном варианте | `reducedMotion` | нет |
| 6 | Иначе | значения пресета или `custom` | — | — |

Правило 5 — компромисс: явный выбор посетителя уважается (он мог включить анимацию сознательно), но вестибулярно опасный эффект — следящий курсор — при системной настройке не включаются никогда. Это строже текущей реализации (там явный выбор включает всё) — Proposed, Q-04.

## 5. Пресеты и матрица

| Флаг | Essential | Balanced (по умолчанию) | Immersive | Custom |
| --- | --- | --- | --- | --- |
| motion — микровзаимодействия, смена темы, робот 404 | off | on | on | выбор |
| transitions — переходы между страницами | off | on | on | выбор |
| webgl — 3D | off | off | on | выбор |
| cursor — интерактивный курсор | off | off | on | выбор |

Матрица итоговых состояний (основные комбинации):

| Режим | reducedMotion | WebGL | Указатель | Итог |
| --- | --- | --- | --- | --- |
| не выбран | нет | есть | fine | Balanced |
| не выбран | да | есть | fine | Essential |
| Immersive | нет | есть | fine, ≥ 48rem | всё on |
| Immersive | нет | нет | fine | webgl off (`unsupported`) → статичная схема, остальное on |
| Immersive | нет | есть | coarse | cursor off; webgl on, если ≥ 48rem |
| Immersive | да | есть | fine | cursor off; webgl on; signature укорочены |
| Essential | любое | любое | любой | всё off |
| Custom webgl on | нет | есть | fine, < 48rem | webgl off (`narrowViewport`) |

Матрица целиком покрывается таблично-параметризованным тестом резолвера (EXP-002).

**Видимость в UI** (бриф §7): Immersive и флаги Custom показываются, только когда соответствующая функция реализована. Список видимых — константа рядом с пресетами, обновляется в задаче, которая реализует функцию.

## 6. Хранение и миграции

- Ключ `ps-experience`, Zustand `persist`, `skipHydration: true`, ручной `rehydrate()` в `ExperienceSync`.
- `partialize` сохраняет только `ExperiencePreferences`. Возможности и итог не сохраняются никогда.
- Версия 1 (сейчас): `{ mode, flags, configured }`. Версия 2: `{ mode, custom, configured }`. `migrate(v1)`: `custom = flags`; `mode` без изменений. Неизвестная версия или битый JSON → значения по умолчанию, без исключения.
- Миграция — чистая функция `migratePreferences(persisted, version)` с тестом (EXP-003).
- Нет `localStorage` (приватный режим, запрет cookies) → стор работает в памяти; ранний скрипт в `try/catch` уже это допускает.
- Синхронизация вкладок: событие `storage` → `rehydrate()` (EXP-005), чтобы смена режима в одной вкладке не спорила с другой.

## 7. Гидратация

Проблема: сервер не знает ни предпочтений, ни устройства, а разметка должна совпасть с первым клиентским рендером.

1. **До отрисовки** ранний скрипт ставит на `<html>` `data-theme` и `data-motion` (и после EXP-006 — все флаги, вычисленные той же логикой). CSS опирается только на атрибуты — нет вспышки и нет расхождения разметки.
2. **Сервер и первый клиентский рендер** показывают безопасный вариант: статичную схему слоёв, без курсора. `useResolvedExperience` реализован на `useSyncExternalStore` с `getServerSnapshot`, возвращающим «всё off» — React сам переключится на клиентское значение после гидратации без ошибки.
3. **После `rehydrate()`** резолвер считает итог, `ExperienceSync` пишет атрибуты, острова получают итог и монтируют улучшения (3D подгружается только теперь).
4. Контент не ждёт гидратации: он весь в серверной разметке.

`suppressHydrationWarning` стоит только на `<html>` (атрибуты меняет ранний скрипт), больше нигде.

**Паритет скрипта и резолвера.** Ранний скрипт — строка, его нельзя импортировать как модуль. Тест EXP-006 выполняет строку скрипта в jsdom с набором состояний `localStorage` и `matchMedia` и сравнивает атрибуты с `resolveExperience` для тех же входов.

## 8. Entry Experience (отложено)

Отменён брифом v0.2 ([DECISIONS.md D-01](DECISIONS.md#1-источник-истины)). Если владелец вернёт — без экрана-заслонки:

```
unknown ──первый визит на / без configured──▶ offered
offered ──выбор режима──▶ configured
offered ──«Пропустить» / уход со страницы / прокрутка──▶ dismissed
* ──прямая ссылка на кейс или якорь──▶ (не показывается)
configured | dismissed ──▶ больше не показывается
```

Предложение — неблокирующая строка над профилем с тремя режимами и ссылкой «Настройки»; контент виден сразу. `dismissed` сохраняется рядом с предпочтениями. До решения владельца не реализуется.

## 9. Интеграция с UI

- `ExperienceModes` (есть, `features/experience-settings`): радио-группа видимых режимов и строка про системное уменьшение движения. Стоит в общем меню настроек шапки (`PrefsMenu`) рядом с языком и темой и в мобильном листе меню. Переключатели Custom вернутся, когда появятся флаги, которые есть что показывать.
- Command Palette (EXT-001): команды «Режим: Essential / Balanced / Immersive».
- Ссылка «Отключить эффекты» в подвале Architecture Explorer → Essential одним действием.
- Смена режима не перезагружает страницу и не сбрасывает прокрутку; переход 3D ↔ схема — Experience Transformation ([MOTION_SPEC.md §5](MOTION_SPEC.md#5-experience-transformation)).
- Изменение системных настроек во время работы (`matchMedia` `change`) пересчитывает возможности и итог сразу.

## 10. Расположение

```
src/shared/experience/
  model/types.ts          типы
  model/presets.ts        PRESETS, VISIBLE_MODES, VISIBLE_FLAGS
  model/resolve.ts        resolveExperience — чистая
  model/migrate.ts        migratePreferences — чистая
  model/store.ts          Zustand persist (только предпочтения)
  model/capabilities.ts   detectCapabilities, подписка на matchMedia
  model/early-script.ts   строка раннего скрипта
  model/use-resolved.ts   useResolvedExperience
  __tests__/              resolve, migrate, early-script parity
src/features/experience-settings/ui/  панель и ExperienceSync
```

Перенос в `shared` нужен, потому что 3D-виджет и Command Palette читают итог, а фича не может импортироваться виджетом соседнего уровня без нарушения ARCH-1 — модель опускается ниже.
