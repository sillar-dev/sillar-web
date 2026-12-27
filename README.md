# sillar.dev

The website of [Sillar](https://github.com/sillar-dev/Sillar), a web browser written from scratch in Rust.
English at `/`, Spanish at `/es`.

- Texts: `content/copy.ts`. Both languages have the same shape, so a missing text does not compile.
- The wall on the front page: what each crate does in `content/parts.ts`, real line counts in `content/stones.json`. Refresh them with
  `node scripts/update-stones.mjs PATH_TO_SILLAR`.
- No cookies, no analytics and nothing loaded from other sites. The typeface is downloaded when the site is built.

## Platform

Next.js, listening on `$PORT` (3000). `GET /health` answers `{"status","db","redis"}`; the site uses neither the
database nor Redis today, and then they are `absent`.

A push to `main` builds the image `ghcr.io/sillar-dev/sillar-web:main-<time>-<sha>`, which the platform deploys: **what
reaches `main` goes public.** Work on a branch.

Local check: `PORT=3000 scripts/smoke-test.sh` (needs Docker).
