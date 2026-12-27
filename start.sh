#!/usr/bin/env bash
set -euo pipefail

# Surya Praveen Vadapalli Portfolio — One-command local launcher
# Usage:
#   ./start.sh          Start production server (builds automatically if .next is missing)
#   ./start.sh --dev    Start Next.js development server with hot reload
#   ./start.sh --check  Run typecheck, lint, build, and E2E verification before starting
#   ./start.sh --open   Open the site in your default browser once ready

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

PORT="${PORT:-3000}"
HOST="${HOST:-127.0.0.1}"
MODE="prod"
RUN_CHECKS=false
OPEN_BROWSER=false

for arg in "$@"; do
  case "$arg" in
    --dev)
      MODE="dev"
      ;;
    --check)
      RUN_CHECKS=true
      ;;
    --open)
      OPEN_BROWSER=true
      ;;
    *)
      echo "Unknown option: $arg"
      echo "Usage: ./start.sh [--dev] [--check] [--open]"
      exit 1
      ;;
  esac
done

if [[ ! -d node_modules ]]; then
  echo "==> Installing dependencies..."
  npm install
fi

if [[ "$RUN_CHECKS" == true ]]; then
  echo "==> Running typecheck, lint, production build, and Playwright E2E checks..."
  npm run typecheck
  npm run lint
  npm run build
  npm run test:e2e
fi

if ss -tln 2>/dev/null | grep -q ":${PORT}\b"; then
  echo "==> Port ${PORT} is already listening."
  echo "    Open: http://${HOST}:${PORT}"
  if [[ "$OPEN_BROWSER" == true ]] && command -v xdg-open >/dev/null 2>&1; then
    xdg-open "http://${HOST}:${PORT}" >/dev/null 2>&1 &
  fi
  exit 0
fi

if [[ "$MODE" == "dev" ]]; then
  echo "==> Starting portfolio in development mode..."
  echo "    URL: http://${HOST}:${PORT}"
  if [[ "$OPEN_BROWSER" == true ]] && command -v xdg-open >/dev/null 2>&1; then
    (sleep 2 && xdg-open "http://${HOST}:${PORT}" >/dev/null 2>&1) &
  fi
  exec npx next dev -p "$PORT" -H "$HOST"
fi

if [[ ! -d .next ]]; then
  echo "==> Building production bundle..."
  npm run build
fi

echo "==> Starting portfolio production server..."
echo "    URL: http://${HOST}:${PORT}"
if [[ "$OPEN_BROWSER" == true ]] && command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://${HOST}:${PORT}" >/dev/null 2>&1) &
fi
exec npx next start -p "$PORT" -H "$HOST"
