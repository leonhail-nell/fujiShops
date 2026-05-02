# fujiShops — local setup on macOS (Homebrew + Bun + MySQL)

The friction-free path on a Mac. One script installs everything missing via Homebrew (PHP, Composer, MySQL, Bun), creates the database, runs migrations + seeders, and installs the JS dependencies.

---

## One-time install

If you don't already have Homebrew, install it from <https://brew.sh> first (paste the one line on their site into Terminal).

Then run the auto-setup script from the repo root:

```bash
cd ~/Documents/fujiShops
bun run setup
# (or, equivalently:)
# bash apps/api/scripts/setup-mac.sh
```

The script is idempotent — re-running it is safe and only does the missing pieces.

What it does:

1. Installs PHP 8.3, Composer, MySQL, and Bun if any are missing.
2. Starts the MySQL service via `brew services start mysql`.
3. Copies `apps/api/.env.example` → `apps/api/.env` (only if `.env` doesn't exist).
4. Runs `composer install` inside `apps/api`.
5. Runs `php artisan key:generate` if `APP_KEY` is empty.
6. Creates the `fujishops` MySQL database (utf8mb4 + unicode_ci).
7. Runs `php artisan migrate --seed`.
8. Runs `bun install` at the repo root for all workspace deps.

---

## Day-to-day

Open **two terminal tabs**:

**Tab 1 — API (Laravel):**

```bash
bun run api:serve
# → http://localhost:8000
```

**Tab 2 — Web (React + Vite):**

```bash
bun run dev:web
# → http://localhost:5173 (opens automatically)
```

The Vite dev server proxies `/api/*` and `/sanctum/*` to `http://localhost:8000`, so cookies and CSRF flow on a single origin.

### Demo logins

- **admin@fujishops.test** / `admin1234` — admin role; can use `/admin` and `/api/admin/*`
- **demo@fujishops.test** / `demo1234` — customer role

### Useful one-liners

```bash
bun run api:fresh      # drop & re-seed the database
bun run api:tinker     # Laravel REPL
bun run api:test       # run Pest tests
bun run api:migrate    # migrate + seed
bun run build          # production build of all workspace packages
bun run preview        # serve the built web app locally
```

---

## What's running where

| Component | Where | How |
|---|---|---|
| PHP / Laravel API | localhost:8000 | `php artisan serve` (built-in dev server) |
| Database | MySQL `fujishops` schema on `127.0.0.1:3306` | `brew services start mysql` |
| Cache | `apps/api/storage/framework/cache/` | File-based — no Redis needed |
| Sessions | `apps/api/storage/framework/sessions/` | File-based |
| Queue | runs synchronously in-request | No worker needed |
| Frontend | localhost:5173 | Vite dev (run by Bun) |
| JS workspaces | root `node_modules`, hoisted by Bun | `bun install` |

When you close both terminal tabs, only MySQL keeps running in the background. Stop it with `brew services stop mysql` if you don't want it on at boot.

---

## Switching to Redis later

When you want a more production-like setup, edit `apps/api/.env`:

```
brew install redis
brew services start redis

# then in apps/api/.env, flip these:
CACHE_STORE=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

The application code doesn't change.

---

## Troubleshooting

**`php: command not found` after install**
Homebrew installs PHP 8.3 to `/opt/homebrew/opt/php@8.3/bin`. The setup script tries to link it; if it's still missing, add to your shell:

```bash
echo 'export PATH="/opt/homebrew/opt/php@8.3/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

**`bun: command not found`**
Bun installs to `/opt/homebrew/bin/bun` on Apple Silicon. If your shell doesn't see it, restart the terminal or run `source ~/.zshrc`.

**`SQLSTATE[HY000] [2002] Connection refused`**
MySQL isn't running. Start it: `brew services start mysql` and re-run `bun run api:migrate`.

**`SQLSTATE[HY000] [1045] Access denied for user 'root'@'localhost'`**
You ran `mysql_secure_installation` and set a root password. Open `apps/api/.env` and put the password in `DB_PASSWORD=...`, then re-run `bun run api:migrate`.

**`419 Page Expired` on login from the frontend**
Clear cookies for `localhost`, restart `bun run dev:web`, and confirm `SANCTUM_STATEFUL_DOMAINS` in `apps/api/.env` includes `localhost:5173,127.0.0.1:5173`.

**`composer install` fails with PHP version mismatch**
Confirm `php -v` is 8.3+. If multiple PHPs are installed, run `brew unlink php && brew link --overwrite --force php@8.3`.

**Port 8000 already in use**
Pick a different port: change `api:serve` in `package.json` to `php artisan serve --port=8001`, and update the proxy targets in `apps/web/vite.config.ts`.

**Want to drop everything and start over**

```bash
cd apps/api
rm -rf vendor .env
mysql -u root -e "DROP DATABASE IF EXISTS fujishops"
cd ../..
rm -rf node_modules apps/*/node_modules packages/*/node_modules
bun run setup
```
