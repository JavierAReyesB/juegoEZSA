#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-5174}"

# Requiere: ngrok instalado y autenticado (ngrok config add-authtoken XXX)
echo "🌐 Abriendo túnel ngrok → http://localhost:${PORT}"
ngrok http "${PORT}"
