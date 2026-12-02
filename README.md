# ENTERIOR — сайт дизайн-студии интерьеров

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-38BDF8?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/прод-GitHub_Pages-222222?logo=githubpages&logoColor=white)

Сайт дизайн-мастерской интерьеров (Курган и Тюмень): дизайн-проекты квартир и домов,
корпусная мебель на заказ, комплектация.

**Демо:** https://getwisher.github.io/enterior/

![Главная страница](docs/home-1440-light.png)

## Возможности

- **Статический экспорт** (`npm run build:static`) — сайт работает на любом хостинге без Node, включая GitHub Pages.
- **Светлая и тёмная темы.**
- **SEO и превью**: metadataBase, canonical, OG-разметка, корректные адреса при публикации в подпапку (`/enterior/`).
- **Типизированный контент** студии в `content/`.

## Стек

Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS 4

## Запуск локально

```bash
npm install
npm run dev
```

```bash
npm run build         # обычная production-сборка
npm run build:static  # статический экспорт в out/ (для GitHub Pages и хостингов без Node)
npm run lint          # ESLint
```

## Документация

- `SPEC.md`, `PRODUCT.md` — спецификация и продуктовая логика
- `DESIGN.md`, `DESIGN-SYSTEM.md`, `DESIGN-LOG.md` — дизайн-система и история решений
- `EDIT-REQUESTS.md` — журнал правок
