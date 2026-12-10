# Лабораторна робота №6 — використання Node.js

**Студентка:** Мартинюк С. О., КБ-209  
**Викладач:** Леськів Т. С.  
**Варіант:** 12 — фреймворк **hapi** (`@hapi/hapi`), обов’язковий `rating` від 1 до 5.

## Структура

- `server.js` — Node.js-сервер, маршрути `GET /`, статичні ресурси та `POST /api/contact`.
- `lab6-server/validation.js` — серверна перевірка полів.
- `src/components/ContactForm.jsx` — React-форма, що надсилає JSON через `fetch`.
- `lab6-server/public/` — згенеровані збіркою Vite HTML/CSS/JS і зображення.
- `data/feedback.jsonl` — локальні звернення (ігнорується Git).
- `tests/` — модульні та інтеграційні тести.
- `public/reviews-sample.json` — локальна копія п’яти тестових записів із JSONPlaceholder, які показувала попередня версія сайту (без мережевих запитів).

## Запуск (PyCharm / VS Code / CMD)

Відкрийте термінал у **корені проєкту**. Потрібен Node.js 22.12+ та npm.

```cmd
npm install
npm start
```

Команда `npm start` спочатку збере React-сайт у `lab6-server/public/`, потім запустить Node.js-сервер. Відкрийте у браузері **http://localhost:3000**. Спробуйте відправити тестове звернення через кнопку «Написати повідомлення». У формі збережено попередні ім’я, email, телефон і повідомлення, додано тільки тему й оцінку 1–5. Блок «Відгуки попередніх роботодавців», п’ять тестових записів, стилі, теми й усі інші розділи залишилися як у вихідному сайті. Відгуки є демонстраційними, а не повідомленнями Formspree.

Зупинка — **Ctrl+C**. Не відкривайте проєкт через `file://` або Vite `npm run dev`, якщо перевіряєте відправлення форми через hapi.

## Приклад коректного запиту (Windows CMD)

В **іншому** терміналі виконайте один рядок:

```cmd
curl -i -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"subject\":\"Lab 6\",\"message\":\"Local persistence test\",\"rating\":5}"
```

Очікується HTTP **201** із `ok: true` та `id`.

## Некоректний запит

```cmd
curl -i -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"subject\":\"Lab 6\",\"message\":\"Invalid rating\",\"rating\":6}"
```

Очікується HTTP **400** — поле `rating` виходить за межі 1–5. Цей запис не зберігається.

## Тести

```cmd
npm test
```

Після `npm install` пакетний файл `package-lock.json` оновиться під нові залежності hapi.

Після успішного звернення перегляньте `data/feedback.jsonl`. Зупиніть сервер і повторіть `npm start`: файл має зберегти попередні записи. Переконайтеся, що http://localhost:3000/data/feedback.jsonl повертає **404**.

## Перевірка через телефон у локальній мережі

1. Дізнайтеся приватну IPv4-адресу комп’ютера командою `ipconfig`.
2. Приєднайте телефон до тієї самої домашньої Wi-Fi мережі.
3. Відкрийте `http://ВАША_IP:3000` і надішліть лише вигадане звернення.
4. Перевірте новий запис у `data/feedback.jsonl` і зупиніть сервер.

Якщо мережа ізолює пристрої, зафіксуйте обмеження і продемонструйте роботу на `localhost`. Не налаштовуйте публічний тунель. Сервер є навчальним і не має HTTPS чи авторизації.

## Git

```cmd
git status
git add package.json package-lock.json server.js lab6-server/validation.js src/components/ContactForm.jsx src/components/Reviews.jsx src/index.css src/theme.css public/reviews-sample.json public/lab_4_js/index.html public/lab_4_js/script.js public/lab_4_js/style.css tests/ .gitignore README_LAB6.md data/.gitkeep
git diff --cached --stat
git commit -m "Add lab 6 Node.js hapi server for variant 12"
git push origin HEAD
```

`node_modules/`, `lab6-server/public/` (автоматична збірка) та `data/feedback.jsonl` не треба додавати до Git. Якщо npm не оновив package-lock.json, приберіть цей шлях із `git add`.
