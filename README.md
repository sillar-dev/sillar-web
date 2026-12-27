# sillar.dev

Web de [sillar.dev](https://sillar.dev), hecha con Next.js.

- Escucha en `$PORT` (3000). `GET /health` → `{"status","db","redis"}`.
- Cada push a `main` construye la imagen `ghcr.io/sillar-dev/sillar-web:main-<fecha>-<sha>` y se despliega.

Desarrollo local: `npm ci && npm run dev`. Comprobar la imagen: `PORT=3000 scripts/smoke-test.sh`.
