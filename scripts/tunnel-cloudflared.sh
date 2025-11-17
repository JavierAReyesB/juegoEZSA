#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-5174}"

# Requiere: cloudflared instalado
echo "☁️  Abriendo túnel Cloudflare → http://localhost:${PORT}"
cloudflared tunnel --url "http://localhost:${PORT}"
