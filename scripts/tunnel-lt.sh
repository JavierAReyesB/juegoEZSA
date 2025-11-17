#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-5174}"
SUB="${SUBDOMAIN:-ezsa-demo-$PORT}"

# Requiere: localtunnel (npm i -g localtunnel)
echo "🛣️  Abriendo localtunnel → http://localhost:${PORT} (subdominio: ${SUB})"
lt --port "${PORT}" --subdomain "${SUB}"
