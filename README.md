# Паразиты Якутии

Игровой сайт о том, как уберечься от паразитов в Якутии: вопрос на входе, мини-тест, 5 уроков, игра «Опасно или безопасно?», большой тест и итоги «было → стало». Без регистрации: прогресс хранится только в браузере.

- Стек: Astro, TypeScript, обычный CSS, `@google/model-viewer` для 3D-рыбы, `canvas-confetti`.
- Все факты, вопросы и источники: `src/data/content.ts`. У каждого факта обязательная ссылка на источник.
- Логика теста: `src/lib/quiz.ts`, проверка: `npm test`.
- Запуск на своём компьютере: установите Node.js 22.23 или новее (nodejs.org), затем дважды щёлкните `start.bat` (Windows) или `start.command` (Mac, Linux). Сайт откроется на http://localhost:4321/parasites-yakutia/.
- Публикация: при пуше в `main` GitHub Actions собирает сайт и выкладывает на GitHub Pages.

Это не медицинский совет.

## GitHub Pages

1. Создайте публичный репозиторий `parasites-yakutia` на GitHub.
2. Загрузите содержимое этой папки в ветку `main` (включая `.github/workflows/deploy.yml`).
3. В Settings → Pages → Build and deployment → Source выберите GitHub Actions.
4. На вкладке Actions запустится Deploy to GitHub Pages; при необходимости нажмите Run workflow.
5. После зелёной отметки откройте ссылку из Settings → Pages.

При сборке в GitHub Actions адрес и путь сайта автоматически вычисляются из имени репозитория.
