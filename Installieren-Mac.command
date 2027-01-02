#!/bin/bash
cd "$(dirname "$0")"
echo "=== Code Studio wird installiert – das dauert einige Minuten ==="
command -v node >/dev/null || { echo "Node.js fehlt. Installiere die LTS-Version von https://nodejs.org und starte dieses Skript erneut."; open https://nodejs.org; exit 1; }
npm install -g @openai/codex && npm install && npm run dist -- --publish never && open dist || echo "Fehler aufgetreten."
