# Тестирование Канбан-доски (JS)

![hexlet-check](https://github.com)

Учебный проект Хекслета: [Автоматизированное тестирование на JavaScript (Playwright)](https://hexlet.io).

## Описание
Набор E2E-тестов для менеджера задач (канбан-доски) с использованием паттерна **Page Object Model** и кастомных фикстур Playwright. Покрыты сценарии аутентификации, управления пользователями, статусами, метками и задачами (включая фильтрацию и перемещение карточек между колонками).

## Стек
- JavaScript (ES Modules)
- Playwright
- Oxlint

## Установка и запуск
```bash
git clone https://github.com
cd js-playwright-project-90
npm ci
npx playwright install
```

Запуск линтера и тестов:
```bash
npm run lint
npx playwright test
```
