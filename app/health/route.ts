import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

async function checkDb(): Promise<string> {
  if (!process.env.DB_HOST) return "absent";
  const mysql = await import("mysql2/promise");
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USERNAME, password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE, connectTimeout: 3000,
  });
  try { await conn.query("SELECT 1"); return "ok"; } finally { await conn.end(); }
}

async function checkRedis(): Promise<string> {
  if (!process.env.REDIS_URL) return "absent";
  const { createClient } = await import("redis");
  const client = createClient({ url: process.env.REDIS_URL, socket: { connectTimeout: 3000 } });
  await client.connect();
  try { return (await client.ping()) === "PONG" ? "ok" : "fail"; } finally { await client.quit(); }
}

export async function GET() {
  try {
    const [db, redis] = await Promise.all([checkDb(), checkRedis()]);
    return NextResponse.json({ status: "ok", db, redis });
  } catch (e) {
    return NextResponse.json({ status: "error", error: (e as Error).name }, { status: 503 });
  }
}
