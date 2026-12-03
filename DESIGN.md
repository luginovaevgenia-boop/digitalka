---
name: "Диджиталка — Цветной софт"
description: "Мягкая цветная платформа авторских цифровых инструментов"
colors:
  paper: "#ffffff"
  ink: "#3b2528"
  muted: "#665359"
  orange: "#ff794d"
  orange-strong: "#ad3b1b"
  peach: "#fff1e6"
  work-peach: "#ffecdf"
  aqua: "#42d1c5"
  aqua-light: "#e4f8f6"
  lilac: "#c1b7ff"
  lilac-light: "#edf0ff"
  yellow: "#ffdb59"
  cream: "#fff7de"
  neutral: "#f7f4f3"
  focus: "#6b50c4"
typography:
  display:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(2.7rem, 5.15vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(2rem, 3.7vw, 3.15rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.04em"
  title:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-.04em"
  body:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 400
    lineHeight: 1.3
  signature:
    fontFamily: "Signature, cursive"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  field: "8px"
  toast: "16px"
  panel: "20px"
  mobile-card: "24px"
  card: "28px"
  pill: "999px"
spacing:
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "26": "26px"
  "28": "28px"
  "30": "30px"
  "32": "32px"
  "36": "36px"
components:
  button-orange:
    backgroundColor: "{colors.orange}"
    textColor: "#331b17"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  filter:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 24px"
  filter-selected:
    backgroundColor: "{colors.yellow}"
  share-input:
    rounded: "{rounded.field}"
    padding: "12px 8px"
    width: "100%"
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  app-card-aqua:
    backgroundColor: "{colors.aqua-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px 30px"
  app-card-yellow:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px 30px"
  app-card-lilac:
    backgroundColor: "{colors.lilac-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px 30px"
  app-card-neutral:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px 30px"
---

# Design System: Диджиталка

## Overview

**Creative North Star: "Цветной софт"**

«Цветной софт» — утверждённый макет №5: белая страница, мягкие персиковые блоки, коралловые действия и бирюзово-сиреневые акценты. Прозрачные матовые 3D-объекты представляют цифровые инструменты, а крупные скругления объединяют блоки.

Golos несёт всю типографическую иерархию; Bad Script остаётся короткой авторской подписью. Асимметричная сетка каталога различает крупную, стандартную и компактную карточки. Тонкие разделители и небольшие тени при наведении поддерживают лёгкий характер интерфейса.

Основание — текущие HTML, CSS, JS и JSON; визуальный ориентир — `.impeccable/reference/approved-option-5.png`. Старое ретро-направление заменено. Браузерный предпросмотр недоступен из-за relay4173; визуальная проверка запланирована после публикации и здесь не подтверждается.

**Key Characteristics:**

- Белый фон, персиковые поверхности и тёмно-коричневый текст.
- Коралловые кнопки-капсулы, бирюзовые и сиреневые акценты.
- Матовые прозрачные WebP-объекты и крупные скругления.
- Асимметричный каталог с последовательным упрощением на узких экранах.

## Colors

### Primary

**Коралл `orange`** выделяет действия; **тёмный коралл `orange-strong`** используется в текстовых ссылках и каретке поля. При наведении кнопка светлеет до `#ff8e69`; текст кнопки — `#331b17`.

### Secondary

**Бирюза `aqua`** и **сиреневый `lilac`** формируют яркие плитки первого экрана. Их светлые варианты используются в каталоге. **Жёлтый `yellow`** выделяет выбранный фильтр, уведомление и декоративную форму; **кремовый `cream`** — карточку грамоты.

### Neutral

**Белый `paper`** — страница; **тёмно-коричневый `ink`** — основной текст; **приглушённый `muted`** — ссылки подвала. **Персик `peach`** — вводный блок; отдельный `work-peach` — блок услуг. **Светлый нейтральный `neutral`** — будущий проект. Точные значения находятся во frontmatter, цвета значков и тонких разделителей — в исходном CSS.

## Typography

Golos Text загружен локально под именем Golos, диапазон файла 400–900; основной текст использует 400, кнопки — 600, заголовки — 700, название бренда — 750. Bad Script загружен как Signature с весом 400. Unbounded больше не используется.

Роли display / headline / title / body / label / signature закреплены во frontmatter. Заголовок первого экрана ограничен `12ch`; вводный текст — `36ch`, текст об авторе — `51ch`. До 819px display меняется на `clamp(2.1rem, 5.35vw, 2.9rem)`, до 719px — `clamp(2.15rem, 8.6vw, 3.5rem)` с высотой строки 1.04. Подпись скрыта в шапке до 819px. Название карточки на среднем экране — `1.6rem`, на узком — `1.8rem`.

## Layout

Контейнер: `min(1280px, calc(100% - 64px))`; до 719px — `calc(100% - 40px)`, то есть боковые поля 20px. Первый экран: `1.9fr 1fr`, промежуток 20px; справа две цветные плитки. До 719px блоки идут друг под другом, плитки образуют две колонки.

Каталог — две колонки, промежуток 20px, `grid-auto-flow:row dense`, автоматическая строка `minmax(clamp(105px, 9.2vw, 125px), auto)`. Featured занимает три строки, standard — две, compact — одну. До 819px карточки становятся обычной двухколоночной сеткой с промежутком 16px, изображением над текстом и `grid-row:auto`; до 539px — одна колонка. При фильтрации включается `is-filtered`: высоты выравниваются, минимальная высота карточки 275px до узкого порога.

Блок об авторе использует три колонки, до 819px две и скрывает декоративный объект, до 719px одну. Блок услуг переходит с трёх колонок к двум до 1099px и к одной до 719px. Основные адаптивные пороги: 1099 / 819 / 719 / 539px; от 1600px увеличены высота вводного блока и размер изображений плиток.

## Elevation & Depth

Глубину создают матовые 3D-иллюстрации и мягкие тени взаимодействия. Обычная карточка без рамки и тени в покое; при наведении подъём на 4px и тень `0 9px 24px #4c354011`. Коралловые кнопки при наведении получают `0 5px 16px #a84c2520`. Уведомление использует `0 6px 24px #33252c20`, панель копирования — `0 8px 32px #30202a20`.

Кривая движения — `cubic-bezier(.16, 1, .3, 1)`. Карточка меняет transform и box-shadow за `.3s`, кнопка — за `.2s`, фильтр — за `.18s`. Нажатие кнопки уменьшает её до `.97`. При reduced-motion отключены анимации, переходы, плавная прокрутка и трансформации взаимодействия.

## Shapes

Крупные поверхности имеют радиус 28px, карточки и блок услуг на мобильном — 24px. Цветные плитки на мобильном — 21px. Кнопки, фильтры, цена и статус — капсулы 999px. Поле URL — 8px; панель копирования — 20px. У карточек нет прежнего графитового контура. Декоративные круги первого экрана частично обрезаны границами блока.

Шесть прозрачных `soft-*.webp` используются в плитках, карточках и авторском разделе; происхождение зафиксировано в `assets/illustrations/SOURCES.json`. Иллюстрации декоративны и имеют пустой alt. Старые SVG могут оставаться в файлах, но не определяют новую визуальную систему.

## Components

- **Коралловая кнопка:** без рамки, минимум 48px, поля 12px / 26px, Golos 600, капсула. Мобильные горизонтальные поля 22px; у WhatsApp — 20px до мобильного переопределения. Ссылка карточки — минимум 44px, на узком экране 46px.
- **Фильтр:** белый фон, тонкая рамка `#cfc3c4`, минимум 44px. Hover затемняет рамку; `aria-pressed=true` даёт жёлтую заливку и рамку. На мобильном поля 9px / 15px и текст `.875rem`.
- **Карточка:** цветная светлая поверхность, поля 28px / 30px. Текст и изображение разделены по ширине; featured / standard / compact меняют композицию. Описание выводится из `summary || description`. Будущий проект имеет статус «В разработке» и не содержит кнопки.
- **Навигация:** горизонтальные ссылки минимум 44px; hover — тёмный коралл и подчёркивание. До 719px список скрыт до `.is-open`, затем раскрывается вертикально. Атрибут `aria-expanded` отражает состояние меню.
- **Поле URL:** readonly, ширина 100%, поля 12px / 8px, рамка `#cbbfc4`, коралловая каретка. Используется только в запасной панели отправки.

Общий клавиатурный фокус — фиолетовая линия 3px с отступом 5px. Контакт разработки в шапке `[data-contact-link]` и кнопка `[data-project-contact]` берут URL из `contact.url`; надпись кнопки — из `contact.buttonText`. Текущий контакт — WhatsApp https://wa.me/79248604162, «Написать в WhatsApp». Instagram остаётся самостоятельной авторской ссылкой.

## Do's and Don'ts

### Do:

- **Do** использовать текущие токены CSS и утверждённый макет №5.
- **Do** набирать интерфейс Golos, оставляя Signature только для авторской подписи.
- **Do** сохранять короткое summary на карточке и полное description в данных.
- **Do** сохранять видимый фокус, интерактивную высоту 44–48px и reduced-motion.

### Don't:

- **Don't** возвращать Unbounded и контурную ретро-стилистику прежней версии.
- **Don't** заменять прозрачные предметные иллюстрации фотографиями людей.
- **Don't** добавлять тяжёлые тени и жёсткие рамки к мягким карточкам.
- **Don't** считать извлечение из кода подтверждением визуальной проверки.
