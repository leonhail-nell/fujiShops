#!/usr/bin/env bash
# fujiShops — one-shot macOS setup using Homebrew.
# Installs PHP 8.3, Composer, MySQL, and Bun via Homebrew (anything missing).
# Then bootstraps the Laravel API: .env, composer install, key, DB, migrate+seed.
# Usage:  bash apps/api/scripts/setup-mac.sh
set -euo pipefail

# Run from the repo root regardless of where the script lives.
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
API_DIR="$ROOT/apps/api"

bold() { printf "\033[1m%s\033[0m\n" "$*"; }
ok()   { printf "\033[32m✓\033[0m %s\n" "$*"; }
warn() { printf "\033[33m!\033[0m %s\n" "$*"; }
die()  { printf "\033[31m✗\033[0m %s\n" "$*"; exit 1; }

# ---------- 1. Homebrew ----------
if ! command -v brew >/dev/null 2>&1; then
  die "Homebrew is not installed. Install from https://brew.sh and re-run this script."
fi
ok "Homebrew detected: $(brew --version | head -1)"

# ---------- 2. PHP 8.3 ----------
if ! command -v php >/dev/null 2>&1 || ! php -r 'exit(version_compare(PHP_VERSION, "8.3", ">=") ? 0 : 1);'; then
  bold "Installing PHP 8.3 via Homebrew…"
  brew install php@8.3 || true
  brew link --overwrite --force php@8.3 || true
fi
ok "PHP $(php -r 'echo PHP_VERSION;')"

# ---------- 3. Composer ----------
if ! command -v composer >/dev/null 2>&1; then
  bold "Installing Composer via Homebrew…"
  brew install composer
fi
ok "Composer $(composer --version | awk '{print $3}')"

# ---------- 4. MySQL ----------
if ! command -v mysql >/dev/null 2>&1; then
  bold "Installing MySQL via Homebrew…"
  brew install mysql
fi
# Start MySQL if it isn't already running
if ! brew services list | grep -E "^mysql\s+started" >/dev/null 2>&1; then
  bold "Starting MySQL service…"
  brew services start mysql
  # give MySQL a moment to come up before we hit it
  sleep 3
fi
ok "MySQL $(mysql --version | awk '{print $3}') running"

# ---------- 5. Bun ----------
if ! command -v bun >/dev/null 2>&1; then
  bold "Installing Bun via Homebrew…"
  brew tap oven-sh/bun 2>/dev/null || true
  brew install bun
fi
ok "Bun $(bun --version)"

# ---------- 6. .env ----------
cd "$API_DIR"
if [ ! -f .env ]; then
  cp .env.example .env
  ok "Copied .env.example → .env"
else
  warn "Found existing .env — leaving it alone."
fi

# ---------- 7. composer install ----------
if [ ! -d vendor ]; then
  bold "Running composer install…"
  composer install --no-interaction --prefer-dist
else
  ok "vendor/ already present — skipping composer install (run \`composer install\` manually if deps changed)"
fi

# ---------- 8. APP_KEY ----------
if ! grep -q "^APP_KEY=base64:" .env; then
  php artisan key:generate
  ok "Generated APP_KEY"
else
  ok "APP_KEY already set"
fi

# ---------- 9. Storage permissions ----------
mkdir -p storage/{app/public,framework/{cache/data,sessions,testing,views},logs} bootstrap/cache database
chmod -R 775 storage bootstrap/cache 2>/dev/null || true
ok "Storage directories ready"

# ---------- 10. Create the fujishops MySQL database ----------
DB_NAME="$(grep -E "^DB_DATABASE=" .env | cut -d'=' -f2- | tr -d '"' | tr -d "'")"
DB_USER="$(grep -E "^DB_USERNAME=" .env | cut -d'=' -f2- | tr -d '"' | tr -d "'")"
DB_PASS="$(grep -E "^DB_PASSWORD=" .env | cut -d'=' -f2- | tr -d '"' | tr -d "'")"
DB_NAME="${DB_NAME:-fujishops}"
DB_USER="${DB_USER:-root}"

bold "Ensuring MySQL database '$DB_NAME' exists…"
if [ -z "$DB_PASS" ]; then
  mysql -u "$DB_USER" -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>/dev/null \
    || die "Couldn't connect to MySQL as $DB_USER. If you set a password via mysql_secure_installation, put it in apps/api/.env (DB_PASSWORD=…)"
else
  mysql -u "$DB_USER" -p"$DB_PASS" -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
fi
ok "Database '$DB_NAME' ready"

# ---------- 11. Migrate + seed ----------
bold "Running migrations + seeders…"
php artisan migrate --seed --force

# ---------- 12. JS deps via Bun ----------
cd "$ROOT"
if [ ! -d node_modules ]; then
  bold "Installing JS dependencies with Bun…"
  bun install
else
  ok "Root node_modules exists — skipping bun install (run \`bun install\` if deps changed)"
fi

# ---------- Done ----------
echo
bold "All set."
printf "  Run \033[1mbun run dev:web\033[0m   (in one tab) → http://localhost:5173\n"
printf "  Run \033[1mbun run api:serve\033[0m (in another) → http://localhost:8000\n\n"
printf "  Demo logins:\n"
printf "    admin@fujishops.test / admin1234\n"
printf "    demo@fujishops.test  / demo1234\n"
