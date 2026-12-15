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
  lilac-light: "#ebe8ff"
  yellow: "#ffdb59"
  cream: "#fff1c4"
  accent: "#da4b23"
  mint: "#d3f7f1"
  neutral: "#f7f4f3"
  focus: "#6b50c4"
typography:
  display:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 5.45vw, 4.85rem)"
    fontWeight: 700
    lineHeight: 0.99
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 2.95vw, 2.62rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.04em"
  title:
    fontFamily: "Golos, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.06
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
  mobile-card: "23px"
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
    padding: "8px 18px"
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
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "var(--pad) calc(var(--pad) * .55) var(--pad) var(--pad)"
  app-card-yellow:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "var(--pad) calc(var(--pad) * .55) var(--pad) var(--pad)"
  app-card-lilac:
    backgroundColor: "{colors.lilac-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "var(--pad) calc(var(--pad) * .55) var(--pad) var(--pad)"
  app-card-neutral:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px calc(var(--pad) * .55) 20px var(--pad)"
---

# Design System: Диджиталка

## Overview

**Creative North Star: "Цветной софт"**

«Цветной софт» — утверждённый макет №5: белая страница, мягкие персиковые блоки, коралловые действия и бирюзово-сиреневые акценты. Прозрачные матовые 3D-объекты представляют цифровые инструменты, а крупные скругления объединяют блоки.

Golos несёт всю типографическую иерархию; Bad Script остаётся короткой авторской подписью. Асимметричная сетка каталога различает крупную, стандартную и компактную карточки. Тонкие разделители и небольшие тени при наведении поддерживают лёгкий характер интерфейса.

Исходный макет №5 находится в `.impeccable/reference/approved-option-5.png`. В текущей версии у сайта единая персиковая обложка с объёмным компьютером. Актуальные размеры задаёт `styles.css`.

**Key Characteristics:**

- Белый фон, персиковые поверхности и тёмно-коричневый текст.
- Коралловые кнопки-капсулы, бирюзовые и сиреневые акценты.
- Матовые прозрачные WebP-объекты и крупные скругления.
- Асимметричный каталог с последовательным упрощением на узких экранах.

## Colors

### Primary

**Коралл `orange`** выделяет действия; **тёмный коралл `orange-strong`** используется в текстовых ссылках и каретке поля. При наведении кнопка светлеет до `#ff8e69`; текст кнопки — `#331b17`.

### Secondary

**Бирюза** выделяет курсор на экране компьютера, **сиреневый** объединяет иллюстрации и карточки. У первой карточки мятный фон. Выбранный фильтр жёлтый, у грамоты кремовый фон. Слово «Нескучное.» набрано акцентным кораллом.

### Neutral

**Белый `paper`** — страница; **тёмно-коричневый `ink`** — основной текст; **приглушённый `muted`** — ссылки подвала. **Персик `peach`** — вводный блок; отдельный `work-peach` — блок услуг. **Светлый нейтральный `neutral`** — будущий проект. Точные значения находятся во frontmatter, цвета значков и тонких разделителей — в исходном CSS.

## Typography

Golos Text загружен локально под именем Golos, диапазон файла 400–900; основной текст использует 400, кнопки — 600, заголовки — 700, название бренда — 750. Bad Script загружен как Signature с весом 400. Unbounded больше не используется.

Крупный заголовок первого экрана занимает три строки. На смартфонах подпись располагается под логотипом, а иллюстрация под кнопкой. Заголовки секций переносятся с помощью text-wrap: balance.

## Layout

Максимальная ширина главной страницы 1280px. Поля варьируются от 16 до 64px. Первый экран делится на текст и иллюстрацию. До 719px включительно они идут друг под другом. До 859px навигация сворачивается, а кнопка связи остаётся в шапке.

Каталог использует асимметричную сетку от 900px. При фильтрации карточки выравниваются. От 560 до 899px остаются две колонки, на более узких экранах одна. В мобильной версии иллюстрация справа от названия, фильтры в два ряда.

После блока об авторе расположен анонс проекта КРАФТ с парой снимков реального интерфейса и ссылкой на business.html. Кнопка WhatsApp внизу страницы дублирует контакт в шапке.

## Elevation & Depth

Глубину создают матовые 3D-иллюстрации и мягкие тени взаимодействия. Обычная карточка без рамки и тени в покое; при наведении подъём на 4px и тень `0 9px 24px #4c354011`. Коралловые кнопки при наведении получают `0 5px 16px #a84c2520`. Уведомление использует `0 6px 24px #33252c20`, панель копирования — `0 8px 32px #30202a20`.

Кривая движения — `cubic-bezier(.16, 1, .3, 1)`. Карточка меняет transform и box-shadow за `.3s`, кнопка — за `.2s`, фильтр — за `.18s`. Нажатие кнопки уменьшает её до `.97`. При reduced-motion отключены анимации, переходы, плавная прокрутка и трансформации взаимодействия.

## Shapes

Иллюстрации WebP и снимки КРАФТ описаны в `assets/illustrations/SOURCES.json`. У карточек радиус 28px на больших экранах, 23px на мобильных. Кнопки и метки скруглены до капсулы.

## Components

- **Кнопки** имеют высоту не менее 44px. Коралловые действия ведут к каталогу и в WhatsApp. Тёмные кнопки ведут к кейсу КРАФТ и к заказу в шапке.
- **Фильтр** получает жёлтую заливку при aria-pressed=true.
- **Карточка** открывается по всей площади благодаря псевдоэлементу ссылки. Статус «В разработке» остаётся неинтерактивным. Текст берётся из summary или description.
- **Навигация** открывается по кнопке меню и закрывается при выборе ссылки или по Escape.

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
