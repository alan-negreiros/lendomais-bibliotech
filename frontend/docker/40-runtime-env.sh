#!/bin/sh
# O Vite fixa import.meta.env no build. Para configurar a URL da API pelo painel
# do Render, sem reconstruir a imagem, gravamos a variável em config.js na partida.
set -eu
url=$(printf '%s' "${VITE_API_URL:-}" | tr -d '"\\\r\n')
printf 'window.__ENV__ = { VITE_API_URL: "%s" };\n' "$url" > /usr/share/nginx/html/config.js
