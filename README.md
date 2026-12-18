# Mini Shop

Каталог товарів із категоріями, пошуком, сортуванням, деталями, кошиком, обраним, оформленням замовлення та відгуками.
Фінальний проєкт блоку Vue.js (лабораторна №7) — Team 1, тема «Mini Shop».

**GitHub Projects:** <https://github.com/users/Nazar-Haras1-dev/projects/1/views/1>

**Deployed version:** <https://nazar-haras1-dev.github.io/mini-shop/>

## Можливості

- **Каталог** із пошуком (debounce), фільтром за категорією, серверним сортуванням і пагінацією; весь стан у URL (`?q=&category=&sort=&page=`) — посиланням можна ділитися, «Назад/Вперед» працюють
- **Сторінка товару**: галерея, ціна зі знижкою, наявність, відгуки (з API + власні), додати в кошик / обране
- **Кошик**: зміна кількості з обмеженням за залишком, видалення, очищення з підтвердженням, підсумок
- **Обране**: зберігається між сесіями, сторінка підвантажує актуальні дані товарів
- **Оформлення замовлення**: форма з валідацією, запит до API, історія замовлень
- **Керування товарами**: створення, редагування, видалення (CRUD через API)
- **Темна тема**, адаптивна верстка, toast-повідомлення замість `alert`, стани loading / error / empty / success з кнопкою «Спробувати ще раз»

## Стек

Vue 3.5 (Composition API, `<script setup lang="ts">`) · Vite · TypeScript (strict) · Vue Router (hash history) · Pinia (setup stores) + `pinia-plugin-persistedstate` ·
Naive UI · Tailwind CSS 4 · VeeValidate + Zod · ESLint · Husky + lint-staged + commitlint · GitHub Actions

## Маршрути

| Шлях | Сторінка | Примітка |
| --- | --- | --- |
| `/` | Каталог | `?q=`, `?category=`, `?sort=`, `?page=`; кешується `<KeepAlive>` |
| `/products/:id` | Деталі товару | dynamic route |
| `/cart` | Кошик | |
| `/favorites` | Обране | |
| `/checkout` | Оформлення | `meta.requiresCart` — з порожнім кошиком редірект у `/cart` |
| `/orders` | Мої замовлення | |
| `/products/new` | Новий товар | підтвердження виходу з незбереженою формою |
| `/products/:id/edit` | Редагування товару | те саме |
| `/*` | 404 | |

## Команда

| Учасник | Роль | Зона відповідальності (слайси FSD) |
| --- | --- | --- |
| Назарій Гарас | Team Lead | каркас, CI/CD, `app`, `shared` (api, config, lib, ui), `entities/review`, `entities/product`, `entities/category`, `features/search-products`, `features/sort-products`, `features/filter-by-category`, `features/toggle-theme`, `widgets/catalog-toolbar`, `widgets/product-grid`, `pages/catalog`, README, deploy |
| Євгеній Андрієш | Developer | `entities/cart`, `entities/favorites`, `entities/order`, `features/add-to-cart`, `features/toggle-favorite`, `features/place-order`, `features/add-review`, `features/manage-product`, `widgets/cart-list`, `pages/cart`, `pages/favorites`, `pages/checkout`, `pages/orders`, guard `requiresCart` |
| Олександр Андрієску | Developer | `widgets/product-reviews`, `widgets/header`, `pages/product-details`, `pages/product-form`, `pages/not-found` |

### Внесок кожного учасника

**Назарій Гарас (Team Lead).** Репозиторій, GitHub Flow (branch protection, CI, Husky), каркас проєкту та правила FSD в ESLint; HTTP-клієнт, UI-kit (`AsyncState`, `FormField`, `PriceTag`, `QuantityStepper`, `ConfirmDialog`), `entities/review`, `useAsyncState`, `useDebouncedRef`;
сутності `product` (Repository, mapper, composables, `ProductCard`) і `category`; пошук, сортування, фільтр за категорією; сторінка каталогу із синхронізацією з `route.query`; перемикач теми; README та deploy.

**Євгеній Андрієш.** Client state: кошик, обране, історія замовлень (Pinia + localStorage); `orderRepository`; кнопки «У кошик» та «Обране» (`useAddToCart`); додавання відгуку (форма з валідацією) та CRUD товару (`manage-product`: форма, `useSaveProduct`, `useDeleteProduct`).
форма оформлення замовлення (VeeValidate + Zod, `usePlaceOrder` з pending і retry); сторінки кошика, обраного, оформлення та замовлень; guard `requiresCart`.

**Олександр Андрієску.** Віджет відгуків `ProductReviews`; сторінки товару, форми товару (guard незбережених змін) і 404; шапка з лічильниками та мобільним меню (`v-click-outside`).
CRUD товару (`manage-product`: форма, `useSaveProduct`, `useDeleteProduct`); сторінки товару, форми товару (guard незбережених змін) і 404; шапка з лічильниками та мобільним меню (`v-click-outside`).

### Про авторство комітів

Частина моїх  комітів (Гараса Назарія) була підписана іншою поштою s@gmail.com, оскільки я помилково вказав її в git config. Ця пошта прив'язана до стороннього GitHub-акаунта, тому GitHub показує автором таких комітів користувача mqa. Насправді це коміти мого акаунта Nazar-Haras1-dev: вони додані через мої pull request-и або мною напряму. Користувач mqa не є учасником команди. Перепрошую за плутанину

## Предметна область та API

Інтернет-магазин. API — [DummyJSON](https://dummyjson.com/docs/products) (без ключа):

- `GET /products` (`limit`, `skip`, `sortBy`, `order`), `/products/search?q=`, `/products/category/{slug}`, `/products/{id}`
- `GET /products/categories`
- `POST /products/add`, `PUT /products/{id}`, `DELETE /products/{id}` — mutation-запити (сервер їх **не зберігає**)
- `POST /carts/add` — оформлення замовлення

Пов’язані server-side сутності: **товари ↔ категорії** (+ відгуки, що приходять у складі товару).

## Запуск

Потрібен Node.js ≥ 22.22.

```bash
npm ci
npm run dev
```

| Команда | Призначення |
| --- | --- |
| `npm run lint` | ESLint (включно з правилами FSD) |
| `npm run type-check` | `vue-tsc --noEmit` |
| `npm run build` | type-check + production-збірка |
| `npm run preview` | локальний перегляд збірки |

Змінні оточення (`.env.example`):

| Змінна | За замовчуванням | Опис |
| --- | --- | --- |
| `VITE_API_URL` | `https://dummyjson.com` | базовий URL API |
| `VITE_BASE` | `/` | base для деплою (GitHub Pages: `/<repo>/`) |

## Структура FSD

```
src/
├── app/        main.ts, App.vue, router (авто-збір routes зі сторінок), providers (Pinia + persist, Naive UI), styles
├── pages/      catalog · product-details · cart · favorites · checkout · orders · product-form · not-found
├── widgets/    header · catalog-toolbar · product-grid · cart-list · product-reviews
├── features/   search-products · sort-products · filter-by-category · toggle-favorite · add-to-cart
│               place-order · add-review · manage-product · toggle-theme
├── entities/   product · category · cart · favorites · order · review
└── shared/     api (HTTP-клієнт) · ui (UI-kit) · lib (composables, утиліти) · config
```

Докладніше — [docs/architecture.md](docs/architecture.md). Межі між шарами перевіряє ESLint, тож порушення FSD не пройдуть CI.

**Межа UI ↔ data-access.** Компоненти не викликають `fetch`. Увесь доступ до API — у `entities/*/api` (Repository):
`productRepository`, `categoryRepository`, `orderRepository`. DTO → модель перетворюють mapper-функції (`productMapper.ts`),
типи DTO не виходять за межі entity.

## Server state та client state

| | Що | Де |
| --- | --- | --- |
| **Server state** | товари, категорії, деталі, відгуки з API | Repository + composables `useProducts`, `useProduct`, `useProductsByIds`, `useCategories` (`useAsyncState`: data / status / error / retry, скасування застарілих запитів) |
| **Client state** | кошик, обране (лише id), історія замовлень, власні відгуки, тема | Pinia setup stores + `pinia-plugin-persistedstate` (localStorage) |
| **URL state** | пошук, категорія, сортування, сторінка каталогу | `route.query` (`useCatalogQuery`) |


## Реалізовані розширення

1. Валідація форм: **VeeValidate + Zod** (відгук, оформлення замовлення, форма товару)
2. **Lazy routes** — усі сторінки `() => import(...)`
3. **Navigation guards** з `route.meta`: `requiresCart` (checkout), `title`; підтвердження виходу з незбереженою формою (`onBeforeRouteLeave` + `beforeunload`)
4. **Prefetch** деталей товару при наведенні/фокусі на картці (`productRepository.prefetch`)
5. **`<Transition>` / `<TransitionGroup>`** — переходи сторінок та анімація списків
6. **`<KeepAlive>`** — каталог зберігає стан при поверненні з деталей
7. Власна **директива `v-click-outside`** (мобільне меню)
8. **Темна тема** з persistence

## Ключові архітектурні рішення

- **Сторінки самі реєструють маршрути.** Кожен слайс `pages/*` експортує `routes` у `index.ts`; `app/router/routes.ts` збирає їх через `import.meta.glob`.
  Додавання сторінки не вимагає змін у роутері — менше конфліктів у командній роботі, усі сторінки завантажуються лениво.
- **Hash-history.** Прямі посилання на вкладені маршрути працюють на GitHub Pages без серверних rewrites.
- **Пошук + категорія.** API не вміє поєднувати їх на сервері, тому в цьому випадку Repository бере всі результати пошуку й фільтрує, сортує та пагінує на клієнті.
  В інших випадках використовуються серверні `limit/skip/sortBy/order`.
- **Захист від race condition.** `useAsyncState` скасовує попередній запит (`AbortController`) і ігнорує застарілі відповіді.
- **Prefetch.** Наведення на картку товару запускає завантаження деталей у короткоживучий кеш Repository — сторінка товару відкривається миттєво.
- **Один ресурс — одне джерело правди.** В «Обраному» лише id; відгуки з API (server state) і власні (client state) зливаються лише на рівні віджета, а не копіюються в store.
- **Помилки.** Усі мережеві помилки перетворюються на `ApiError` з людським повідомленням; кожен стан помилки має кнопку повтору.

## Відповідність вимогам лабораторної

| Вимога | Реалізація |
| --- | --- |
| Дві пов’язані server-side сутності | `product` ↔ `category` (+ `order` через `/carts/add`) |
| Список і деталі, dynamic route | `pages/catalog`, `pages/product-details` (`/products/:id`) |
| Пошук (debounce), сортування, пагінація, sync з `route.query` | `useDebouncedRef`, `features/sort-products`, `NPagination`, `useCatalogQuery` |
| CRUD / mutation | `features/manage-product`, `features/place-order` |
| Форми з валідацією | відгук, оформлення замовлення, форма товару (VeeValidate + Zod) |
| Pinia + persistence | `entities/cart`, `favorites`, `order`, `review`, тема |
| Repository | `entities/*/api/*Repository.ts` |
| Повторно використовувані UI-компоненти зі slots | `shared/ui` (`AsyncState`, `FormField`, `ConfirmDialog` — зі slots) |
| Власні composables | `useAsyncState`, `useDebouncedRef`, `useCatalogQuery`, `useAddToCart`, `usePlaceOrder`, `useSaveProduct` |
| Loading / error / empty / success, pending, retry | `AsyncState`, `:loading` кнопок, `retry()` у composables |


## Git-процес

GitHub Flow: `main` захищена, зміни — лише через PR з approve та зеленим CI (ESLint, `vue-tsc --noEmit`, build);
гілки `feature/*`, `fix/*`, `chore/*`; Conventional Commits; без squash merge (перевіряється commitlint через Husky).

## Відомі обмеження

DummyJSON не зберігає POST/PUT/DELETE — після створення/редагування/видалення товару сервер повертає відповідь,
але список товарів не змінюється. Це зазначено в інтерфейсі.
