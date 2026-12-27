#!/usr/bin/env bash
# Builds the image and checks GET /health without and with MariaDB+Valkey.
set -euo pipefail
PORT="${PORT:-3000}"
IMG=sillar-web-smoke:local NET="smoke-$$"
cleanup() { docker rm -f smoke-app smoke-db smoke-kv >/dev/null 2>&1 || true; docker network rm "$NET" >/dev/null 2>&1 || true; }
trap cleanup EXIT
docker build -q -t "$IMG" . >/dev/null
docker network create "$NET" >/dev/null
KEY="base64:$(head -c32 /dev/urandom | base64)"
health() { for i in $(seq 1 60); do out=$(docker run --rm --network "$NET" curlimages/curl:8.17.0 -s "http://smoke-app:${PORT}/health" || true); [ -n "$out" ] && { echo "$out"; return; }; sleep 2; done; echo "no response"; }
# Each expectation exits on its own: with set -e, a failure inside an && chain would not stop the script.
expect() { echo "$out" | grep -q "$1" || { echo "FAIL: expected $1"; exit 1; }; }
run_app() { docker rm -f smoke-app >/dev/null 2>&1 || true; docker run -d --name smoke-app --network "$NET" -e PORT="$PORT" -e APP_KEY="$KEY" -e APP_SECRET=x "$@" "$IMG" >/dev/null; }

run_app
out=$(health); echo "no deps: $out"
expect '"status":"ok"'; expect '"db":"absent"'; expect '"redis":"absent"'

docker run -d --name smoke-db --network "$NET" -e MARIADB_ROOT_PASSWORD=r -e MARIADB_DATABASE=app -e MARIADB_USER=app -e MARIADB_PASSWORD=p mariadb:10.11 >/dev/null
docker run -d --name smoke-kv --network "$NET" valkey/valkey:9.1.2-alpine valkey-server --requirepass k >/dev/null
sleep 15
run_app -e DB_CONNECTION=mariadb -e DB_HOST=smoke-db -e DB_PORT=3306 -e DB_DATABASE=app -e DB_USERNAME=app -e DB_PASSWORD=p \
        -e DATABASE_URL=mysql://app:p@smoke-db:3306/app -e REDIS_URL=redis://:k@smoke-kv:6379 -e REDIS_PASSWORD=k -e REDIS_CLIENT=predis
out=$(health); echo "with deps: $out"
expect '"status":"ok"'; expect '"db":"ok"'; expect '"redis":"ok"'
echo SMOKE OK
