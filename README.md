# fujiShops

A modern e-commerce monorepo — Laravel 11 API + React 18 storefront, organized as Bun workspaces. Built to the spec in `PROJECT_PLAN.md`.

```
fujiShops/
├── apps/
│   ├── api/                  Laravel 11 backend (PHP 8.3+, MySQL 8)
│   └── web/                  React 18 + TypeScript + Material UI storefront
├── packages/
│   └── shared-types/         TS types consumed by both apps
├── docker/                   Optional: nginx, php-fpm, mysql container configs
├── docker-compose.yml        Optional alternative to local Homebrew setup
├── package.json              Root workspace + Bun scripts
├── SETUP-LOCAL.md            macOS Homebrew + Bun + MySQL setup guide
└── README.md
```

---

## Quick start

The recommended path on macOS is **Homebrew + Bun + MySQL** — no Docker, no Node, no pnpm. Run one command and you're set up.

```bash
cd ~/Documents/fujiShops
bun run setup
# (first time only — equivalent to: bash apps/api/scripts/setup-mac.sh)
```

The script installs anything missing (PHP 8.3, Composer, MySQL, Bun), starts MySQL, copies `.env`, runs `composer install`, generates the app key, creates the `fujishops` database, runs migrations + seeders, and runs `bun install` for the JS workspaces.

Full details, including Redis upgrade and troubleshooting, are in **[SETUP-LOCAL.md](./SETUP-LOCAL.md)**.

Then in **two terminal tabs**:

```bash
# tab 1 — Laravel API
bun run api:serve            # → http://localhost:8000

# tab 2 — React + Vite
bun run dev:web              # → http://localhost:5173
```

### Demo logins

- **admin@fujishops.test** / `admin1234` — admin role; can use `/admin` and `/api/admin/*`
- **demo@fujishops.test** / `demo1234` — customer role

### No-install preview

`apps/web/preview.html` is a self-contained static page showing the visual design — open it directly in a browser to see the look without running anything.

### Alternative: Docker

If you prefer everything in containers, `docker-compose.yml` brings up nginx + PHP-FPM 8.3 + MySQL 8 + Redis 7. Edit `apps/api/.env` to point at the Docker hostnames (`DB_HOST=mysql`, `REDIS_HOST=redis`) and run `docker compose up -d`. The application code is identical.

---

## Common scripts (from the repo root)

| Command | What it does |
|---|---|
| `bun run setup` | One-time macOS Homebrew setup (PHP, Composer, MySQL, Bun, DB, deps) |
| `bun run dev:web` | Run the web app (Vite on :5173) |
| `bun run api:serve` | Run the Laravel API (`php artisan serve` on :8000) |
| `bun run build` | Production build of all workspace packages |
| `bun run build:web` | Build only the web app into `apps/web/dist/` |
| `bun run preview` | Preview the built web app |
| `bun run api:migrate` | Run migrations + seeders |
| `bun run api:fresh` | Drop everything and re-migrate + seed |
| `bun run api:tinker` | Open Laravel Tinker REPL |
| `bun run api:test` | Run Pest tests |

---

## What's wired up

### Frontend (`apps/web`)

The full storefront from earlier phases is intact: home, catalog with filters + live search, product detail with size/color variants, cart drawer + cart page, 4-step checkout, account section (profile, orders, tracking, addresses, wishlist), admin dashboard with KPIs, revenue chart, product + order tables. Currently still uses the seed data in `apps/web/src/data/*` — swap to API calls in the next phase.

### Backend (`apps/api`)

Laravel 11 with the simplified `bootstrap/app.php` configuration:

- **Models:** User, Address, Category, Product, ProductVariant, ProductImage, Cart, CartItem, Order, OrderItem, Payment, Coupon, Review.
- **Migrations** (12 files) match `PROJECT_PLAN.md` §3 exactly — InnoDB, `utf8mb4_unicode_ci`, decimal money, JSON snapshot columns, fulltext index on products.
- **API endpoints** under `/api/*` for products, categories, cart (guest + user), checkout (preview + place order), orders, addresses, wishlist, plus auth and admin routes — all in `routes/api.php`.
- **Resources** (`app/Http/Resources/*`) transform every response to the camelCase shapes in `packages/shared-types`, so the frontend never sees `snake_case` fields.
- **Form requests** validate every write (`RegisterRequest`, `LoginRequest`, `StoreAddressRequest`, `AddToCartRequest`, `PlaceOrderRequest`).
- **Services** (`app/Services/*`) hold the business logic — `CartService` (incl. guest-cart merging), `OrderService` (atomic placement w/ stock locking), `InventoryService`, `CouponService`, `PaymentService` (Stripe stub).
- **Middleware:** `EnsureUserIsAdmin`, `MergeGuestCart`, `role` (Spatie).
- **Events:** `OrderPlaced` fires on checkout — wire listeners in phase 8 for email and webhooks.
- **Sanctum SPA mode** is preconfigured (CORS, stateful domains, CSRF cookie); `merge.guest.cart` middleware moves a guest's cart into their user cart on first authenticated request.

### Shared types (`packages/shared-types`)

Single source of truth for `Product`, `Category`, `Cart`, `Order`, `Address`, `User`, `Coupon`, `Review`, plus API envelope types (`ApiResponse<T>`, `ApiErrorResponse`). Both apps consume it via `@fujishops/shared-types`.

---

## Architecture: action-style endpoints

The whole codebase follows a single, opinionated pattern: **one action per file, one endpoint per action**.

### Endpoints

Every API endpoint is `POST /api/<verb>-<noun>`. Read params travel in the JSON body alongside writes, so the frontend always uses the same Axios shape.

```
POST /api/list-products            POST /api/login
POST /api/get-product              POST /api/register
POST /api/list-categories          POST /api/me
                                   POST /api/logout
POST /api/get-cart
POST /api/add-to-cart              POST /api/list-orders
POST /api/update-cart-item         POST /api/get-order
POST /api/remove-cart-item         POST /api/preview-checkout
                                   POST /api/place-order
POST /api/list-addresses
POST /api/add-address              POST /api/list-wishlist
POST /api/update-address           POST /api/add-to-wishlist
POST /api/delete-address           POST /api/remove-from-wishlist

POST /api/admin/dashboard-stats    POST /api/admin/list-orders
POST /api/admin/list-products      POST /api/admin/update-order-status
POST /api/admin/create-product
POST /api/admin/update-product
POST /api/admin/archive-product
```

### Backend (`apps/api/`)

- **`app/Http/Controllers/Api/<Module>/<Verb><Noun>.php`** — single-action invokable controller per endpoint. Each is a thin `__invoke` that validates input via a `FormRequest` (or inline `$request->validate(...)`) and delegates to an Action class. Example: `AddAddress.php`.
- **`app/Actions/<Module>/<Verb><Noun>Action.php`** — domain logic for non-trivial flows. Examples: `PlaceOrderAction` (atomic stock locking), `MergeGuestCartIntoUserCartAction`, `CalculateOrderTotalsAction`. Trivial reads (list / get) stay inline in the controller — no Action needed.
- **`app/Http/Resources/`** — output transformers that snake_case → camelCase the response shape, matching `packages/shared-types`.
- **`app/Http/Requests/`** — `FormRequest` validators reused across related actions (`StoreAddressRequest` is shared between `AddAddress` and `UpdateAddress`, etc.).

### Frontend (`apps/web/src/`)

- **`api/client.ts`** — Axios instance with `withCredentials: true`, `withXSRFToken: true`, automatic `/sanctum/csrf-cookie` seeding on mutating requests, and 419-retry handling.
- **`api/queryClient.ts`** — single `QueryClient` mounted in `App.tsx`. Centralized `queryKeys` so every read/write touches the same cache slot. 30s default stale time; 4xx errors don't retry.
- **`api/<module>/<verb><Noun>.ts`** — one tiny typed function per endpoint. Example: `api/addresses/addAddress.ts` exports just `addAddress(payload)`.
- **`hooks/<module>/use<Verb><Noun>.ts`** — one TanStack Query hook per action. Queries (`useGet…`, `useList…`) for reads; mutations (`useAdd…`, `useUpdate…`, `useDelete…`, `usePlace…`) for writes. Each mutation invalidates exactly the cache keys it touches — `useAddAddress` invalidates `queryKeys.addresses`, `usePlaceOrder` clears `queryKeys.cart` and `queryKeys.orders`, etc.
- **Common UI** — `<LoadingState />` and `<ErrorState />` in `components/common/`. `ErrorState` special-cases the "API offline" case (status 0) with a hint pointing at SETUP-LOCAL.md.
- **Vite dev proxy** forwards `/api/*` and `/sanctum/*` to `http://localhost:8000` so cookies share an origin in development.

### Why this shape

- **Find-by-feature.** Every endpoint = one route line + one controller file + one Action file (when the logic earns it). Need to change "add to cart"? Open exactly two files.
- **Tiny diffs.** Each file has one reason to change. PRs touch what they need to and nothing else.
- **Symmetric on both sides.** `api/cart/addToCart.ts` ↔ `hooks/cart/useAddToCart.ts` ↔ `Api/Cart/AddToCart.php` ↔ `Actions/Cart/AddToCartAction.php`. The grep is always obvious.
- **Same Axios shape everywhere.** All POSTs with JSON body — caching headers don't enter the picture, and the frontend's call sites all look the same.

## What's *not* yet wired

1. **Stripe** — `PaymentService::createPaymentIntent` returns a stub. Replace with the real `Stripe\PaymentIntent::create()` call and add the webhook controller at `POST /api/webhooks/stripe`. The frontend checkout currently sends `paymentToken: "tok_demo"` as a placeholder.
2. **Image uploads** — wire `spatie/laravel-medialibrary` into the admin Product create/update flow and update `ProductImageResource` to return the uploaded path instead of the placeholder palette key.
3. **Tests** — Pest is in `composer.json` but no tests are written yet. Start with auth (register/login/logout) and the order placement transaction.
4. **Admin UI write paths** — the admin dashboard, product table, and orders table are read-only. Wire up create/update mutations against the existing `/api/admin/*` endpoints.
5. **Email + queues** — `MAIL_MAILER=log` for now. In phase 8, add notifications (`OrderConfirmation`, `Shipped`, `PasswordReset`) and queue them via Horizon.

---

## Architecture choices worth knowing

- **API-only Laravel.** No Blade templates; the SPA owns all rendering. Sessions still flow via cookies because Sanctum's SPA mode is genuinely the simplest secure auth for first-party React apps.
- **Money is decimal everywhere.** `decimal(10, 2)` in MySQL, `decimal:2` casts in models, `(float)` only at serialization in Resources.
- **Cart works for guests too.** Carts live in `carts` keyed by `session_id` until login, when `MergeGuestCart` middleware promotes them to `user_id`. Frontend cart store mirrors this contract.
- **Order placement is atomic.** `Actions/Orders/PlaceOrderAction` runs in a single transaction with `lockForUpdate` on each product row (via `Actions/Inventory/ReserveCartStockAction`), so concurrent checkouts can't oversell. Coupon discount and tax are applied to the snapshot; the line items copy product name + SKU so historical orders stay correct after products change.
- **Routing is camelCase ↔ snake_case at the boundary.** Database columns are `snake_case` (Laravel convention); API responses and shared types are `camelCase` (JS convention). Resources do the translation.

---

## Folder map (selected)

```
apps/api/
├── app/
│   ├── Models/                 # Eloquent models
│   ├── Http/
│   │   ├── Controllers/Api/    # Auth, Customer, Admin
│   │   ├── Requests/           # FormRequest validators
│   │   ├── Resources/          # API response shape
│   │   └── Middleware/         # EnsureUserIsAdmin, MergeGuestCart
│   ├── Services/               # Cart, Order, Inventory, Coupon, Payment
│   └── Events/                 # OrderPlaced
├── database/
│   ├── migrations/             # 12 migrations
│   └── seeders/                # Seeds 16 products + roles + coupons + demo users
├── routes/
│   ├── api.php                 # All API routes
│   └── console.php
├── bootstrap/app.php           # Laravel 11 simplified config
├── composer.json
└── .env.example

apps/web/
├── src/                        # All the storefront code (unchanged)
├── public/
├── index.html
├── preview.html                # Static design preview
├── package.json                # @fujishops/web
├── tsconfig.json
└── vite.config.ts              # Aliases @ + @fujishops/shared-types, proxies /api

packages/shared-types/
├── src/index.ts                # All domain types
└── package.json                # @fujishops/shared-types
```
