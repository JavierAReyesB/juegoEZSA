#!/usr/bin/env bash
set -euo pipefail

# Arranca Vite escuchando en todas las interfaces y puerto fijo
PORT="${PORT:-5174}"

echo "▶️  Iniciando Vite en 0.0.0.0:${PORT}..."
# Si usas pnpm/yarn, cambia el comando
npx vite --host 0.0.0.0 --port "${PORT}"
