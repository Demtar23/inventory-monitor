# AI Usage Notes

## AI Assistants Used

- ChatGPT — requirements analysis, project planning,
  JavaScript explanations, OData API integration guidance,
  and code review.
- Codex — HTML structure, CSS styling,
  responsive layout implementation, final code review,
  and documentation assistance.

## Key Prompts

### Prompt 1 — Dashboard layout and styling (Codex)

```text
Працюємо над тестовим завданням Inventory Monitor - це вебзастосунок для моніторингу складських залишків товарів із Northwind OData API.



У проєкті вже реалізовано отримання даних з API, автоматичну пагінацію та клас Product із методами needsReorder() і getter stockValue.



На поточному етапі потрібно реалізувати лише HTML-структуру та CSS-стилізацію застосунку.



**Технологічні обмеження:**

- Використовувати лише чистий HTML5 та CSS3.
- Без фреймворків, бібліотек, CDN-залежностей та інструментів збирання.
- Використовувати наявні файли index.html та styles.css.
- Не змінювати JavaScript-файли, бізнес-логіку, API-інтеграцію та документацію.

**Структура інтерфейсу:**

1. Header із назвою Inventory Monitor та коротким підзаголовком.
2. Три інформаційні картки:
   - Total products.
   - Needs reorder.
   - Stock value.
3. Панель керування:
   - Поле пошуку товарів за назвою.
   - Select для фільтрації за категорією.
   - Select для сортування за ціною та залишком у порядку зростання або спадання.
4. Таблиця товарів із колонками:
   - Product name.
   - Category.
   - Supplier.
   - Price.
   - Stock.
   - Status.
5. Місце для відображення кількості видимих товарів.
6. Передбачити HTML-елементи для станів Loading, Error та Empty.

**Вимоги до дизайну:**

- Сучасний мінімалістичний корпоративний dashboard.
- Світла тема, нейтральний світло-сірий фон, білі картки та синій акцентний колір.
- Чітка візуальна ієрархія, читабельна типографіка та узгоджені відступи.
- Охайна таблиця з hover-ефектом.
- Передбачити CSS-класи для статусів In stock, Needs reorder та Discontinued.
- Рядки товарів, які потребують дозамовлення, повинні мати ненав'язливе візуальне виділення.
- Забезпечити зручне використання на мобільних пристроях, зокрема при ширині екрана 375 px.
- Уникати зайвих декоративних елементів, градієнтів та складних анімацій.

**Вимоги до якості коду:**

- Семантичний та доступний HTML.
- Зрозумілі назви CSS-класів та ідентифікаторів.
- CSS custom properties для основних кольорів та повторюваних значень.
- Передбачити ідентифікатори для елементів, з якими надалі працюватиме JavaScript.
- Не додавати статичні демонстраційні товари або вигадані значення підсумків. Таблиця та підсумки будуть заповнюватися динамічно.
- Зберегти підключення наявного script.js.

Спочатку проаналізуй поточну структуру проєкту, після чого реалізуй HTML та CSS. Наприкінці коротко поясни внесені зміни та зазнач ідентифікатори елементів для майбутньої JavaScript-інтеграції.
```

### Prompt 2 — Final code review and documentation (Codex)

```text
Працюємо над завершенням тестового завдання Inventory Monitor - це вебзастосунок для моніторингу складських залишків товарів із Northwind OData API.

Основну функціональність застосунку та три SQL-запити вже реалізовано. Проєкт перебуває на фінальному етапі перед публікацією на GitHub Pages.

Твоє завдання - це провести фінальний аудит проєкту на відповідність технічному завданню, перевірити якість реалізації та завершити оформлення документації.

## 1. Технологічні обмеження

- Використовувати лише чистий HTML5, CSS3 та JavaScript (ES6+).
- Без фреймворків, бібліотек, CDN-залежностей та інструментів збирання.
- Зберегти наявну структуру та архітектуру проєкту.
- Не додавати функціональність, якої не вимагає технічне завдання.
- Не виконувати масштабний рефакторинг або необґрунтовану оптимізацію.

## 2. Перевірка відповідності технічному завданню

Перевір усі файли проєкту та відповідність реалізації таким вимогам:

### API та модель даних

- Отримання даних із Northwind OData API з використанням async/await.
- Завантаження всіх товарів із підтримкою пагінації.
- Отримання назв категорій та постачальників.
- Коректна обробка помилок HTTP-запитів.
- Наявність класу Product.
- Коректна реалізація методу needsReorder(): товар потребує дозамовлення, якщо Discontinued = false та UnitsInStock <= ReorderLevel.
- Коректна реалізація getter stockValue: UnitPrice × UnitsInStock.
- Використання needsReorder() та stockValue у таблиці й розрахунках підсумків відповідно до їхнього призначення.

### Інтерфейс та функціональність

- Таблиця містить назву товару, категорію, постачальника, ціну, залишок та статус.
- Товари, які потребують дозамовлення, візуально виділені.
- Підсумки розраховуються лише за товарами, які зараз відображаються в таблиці:
  - кількість товарів;
  - кількість товарів, які потребують дозамовлення;
  - загальна вартість залишків із двома знаками після коми.
- Пошук за назвою без урахування регістру.
- Фільтрація за категорією.
- Сортування за ціною та залишком в обох напрямках.
- Коректна одночасна робота пошуку, фільтрації та сортування.
- Збереження початкового масиву товарів.
- Коректне відображення станів Loading, Error та Empty.
- Коректне відновлення таблиці після очищення фільтрів.

### HTML та CSS

- Семантичність HTML та базова доступність інтерфейсу.
- Відповідність HTML-ідентифікаторів JavaScript-селекторам.
- Читабельність та узгодженість CSS.
- Коректна адаптивність на мобільних пристроях, зокрема при ширині 375 px.
- Відсутність необґрунтованого горизонтального прокручування всієї сторінки.
- Збереження наявного дизайну.

### SQL

Перевір три запити у файлі sql/queries.sql:

1. Назви й ціни товарів, які є в продажу та коштують більше ніж 20, від найдорожчого.
2. Назва товару та назва категорії для всіх товарів категорії Seafood.
3. Назва товару, назва категорії, назва та країна постачальника для товарів, які потребують дозамовлення.

Врахуй, що за умовою SQL поле Discontinued має значення 0 для товарів у продажу та 1 для товарів, знятих із продажу.

Перевір синтаксис, назви таблиць і колонок, умови JOIN, фільтрацію та сортування.

За можливості виконай запити на тимчасовому наборі тестових даних, використовуючи наявні інструменти середовища. Не додавай до репозиторію тестову базу даних, сторонні залежності або допоміжні файли.

## 3. Перевірка якості коду

Зверни увагу на:

- потенційні логічні помилки;
- граничні випадки;
- зрозумілість назв змінних і функцій;
- розподіл відповідальності між модулями;
- дублювання бізнес-логіки;
- обробку помилок;
- безпечну роботу з DOM;
- невикористаний код та зайві console.log;
- коректність відносних шляхів для майбутнього деплою на GitHub Pages;
- відсутність конфіденційних даних, ключів доступу та зайвих файлів у публічному репозиторії.

Оцінюй код відповідно до масштабу невеликого тестового завдання для trainee-позиції. Не пропонуй надмірно складних архітектурних рішень.

## 4. Завершення README.md

Доповни наявний README.md англійською мовою, зберігши його поточну структуру:

- Overview - це короткий опис застосунку та його призначення.
- Features - це фактично реалізована функціональність.
- Technologies - це використані технології.
- Getting Started - це зрозуміла інструкція локального запуску через HTTP-сервер, наприклад Live Server, без встановлення залежностей проєкту.
- Live Demo - тут залиш місце для майбутнього посилання на GitHub Pages, оскільки деплой ще не виконано.
- Project Structure - це актуальна структура файлів із коротким описом їхнього призначення.
- Known Limitations - це лише реальні обмеження або незавершені вимоги, якщо такі є. Не вигадуй недоліки.
- Time Spent - тут залиш поточне значення Approximately 4.5 hours (in progress), оскільки остаточний час буде зазначено вручну після завершення роботи.

Документація має бути лаконічною, професійною, зрозумілою та відповідати фактичному стану проєкту.

## 5. Перевірка AI_NOTES.md

Переглянь наявний файл AI_NOTES.md.

- Збережи оригінальний промпт, наявні факти, опис помилок AI та виконаної роботи.
- Перевір англійську граматику, читабельність і Markdown-форматування.
- За потреби виправ лише мовні та форматувальні неточності.
- Не вигадуй промпти, помилки AI, результати тестування або самостійно виконану розробником роботу.
- Не приписуй розробнику дії, які виконав AI.
- Другий оригінальний промпт та результати фінального аудиту розробник додасть вручну після перевірки твоєї роботи.

## 6. Обмеження щодо внесення змін

На цьому етапі дозволено редагувати лише README.md та AI_NOTES.md.

Не змінюй HTML, CSS, JavaScript, SQL та інші файли проєкту без мого окремого підтвердження.

Якщо знайдеш проблему в коді, опиши її, зазнач файл і відповідне місце, поясни причину та запропонуй конкретне виправлення.

Не створюй Git-коміти, не виконуй push та не публікуй застосунок.

## 7. Очікуваний результат

Після завершення роботи надай звіт українською мовою, який міститиме:

1. Загальну оцінку готовності проєкту.
2. Чекліст відповідності всім функціональним вимогам.
3. Виявлені проблеми з розподілом за пріоритетом: Critical, Important, Optional.
4. Результати фактично виконаних перевірок та тестів.
5. Перелік перевірок, які не вдалося виконати та які потребують ручного тестування.
6. Перелік змін у README.md та AI_NOTES.md.
7. Рекомендації перед публікацією на GitHub Pages.

Чітко розрізняй статичний аналіз коду та фактичне виконання тестів. Не стверджуй, що функціональність перевірено в браузері або SQL-запити виконано, якщо відповідні перевірки насправді не проводилися.

Головна мета - це перевірити готовність наявного рішення до здачі, а не переписувати проєкт з нуля.
```

## AI Mistakes and Corrections

ChatGPT suggested using nested `$select` inside `$expand`
to reduce the amount of data transferred from the API.

After checking the actual API response in the browser
console, I noticed that the service still returned
all properties of Category and Supplier.

I reverted to the working `$expand=Category,Supplier`
query and preserved the existing pagination logic.

During the review of the CSS generated by Codex, I
noticed an unnecessary use of `!important` in the
`.cell--numeric` selector.

After discussing CSS specificity with ChatGPT, I replaced
it with `.products-table .cell--numeric` and removed
the `!important` declaration.

During the final review, Codex identified that the
numeric cell alignment still had a CSS specificity issue.
I decided to keep the current styling because it does
not affect functionality or readability.

## Independent Work and Verification

- Created and configured the GitHub repository
  and local development environment.
- Explored the OData API responses in the browser.
- Verified that all 77 products were loaded.
- Inspected category and supplier data.
- Executed manual checks of the Product class,
  including reorder status and stock value calculations.
- Reviewed the generated HTML and CSS.
- Inspected the dashboard layout on desktop
  and mobile screen sizes.
- Identified unnecessary use of `!important`
  and refined the CSS selector.
- Implemented DOM-based product rendering and summary
  calculations with guidance from ChatGPT.
- Manually verified product statuses and row highlighting.
- Verified loading state behavior during API requests.
- Tested error handling by temporarily changing
  the API endpoint to an invalid one.
- Verified summary calculations against manually
  calculated values for a subset of five products.
- Implemented dynamic category options using Map.
- Implemented case-insensitive search, category
  filtering, and price and stock sorting with
  guidance from ChatGPT.
- Preserved the original product array during
  filtering and sorting.
- Implemented empty state handling.
- Manually tested individual and combined filters,
  sorting options, and dynamic summary updates.
- Verified that sorting does not change summary values.
- Verified that empty results display zero values
  and that clearing filters restores the products.
- Wrote three SQL queries using SELECT, WHERE,
  ORDER BY, and INNER JOIN with review from ChatGPT.
- Reviewed all JavaScript, HTML, and CSS files
  after the AI-assisted final audit.
- Manually tested the application on desktop
  and at a mobile viewport of 375 × 805 px.
- Verified that horizontal scrolling is limited
  to the table container on mobile.
- Rechecked search, filtering, sorting,
  and summary calculations.
- Verified loading, error, and empty states.
- Verified application recovery after blocking
  and restoring API requests.
- Checked the browser console for unexpected errors.
- Reviewed the documentation generated by Codex.
- Deployed the application to GitHub Pages.
- Manually verified the deployed application,
  including API requests, functionality,
  responsive layout, and browser console.

## AI-Assisted Final Review

- Used Codex to perform a final project audit
  against the technical requirements.
- Codex performed automated checks of API pagination,
  product business logic, UI behavior, and error handling.
- Codex executed all three SQL queries in SQLite
  using temporary test data.
- Codex assisted with completing the README.md.
- No application source code was modified
  automatically during the final audit.