import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";
import { sign } from "./security";
import { site } from "./site";

const COOKIE = "ia_admin";
const HOURS = 8;

export async function createSession(userId, request) {
  const token = randomBytes(32).toString("hex");
  const db = await getDb();
  await db.batch(
    [
      { sql: "DELETE FROM admin_sessions WHERE expires_at < ?", args: [Date.now()] },
      { sql: "INSERT INTO admin_sessions VALUES (?, ?, ?)", args: [sign(token), userId, Date.now() + HOURS * 3_600_000] },
    ],
    "write",
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: request.headers.get("x-forwarded-proto") === "https" && site.url.startsWith("https"),
    path: "/",
    maxAge: HOURS * 3600,
  });
}

export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const db = await getDb();
  const { rows } = await db.execute({
    sql: "SELECT u.id, u.username FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?",
    args: [sign(token), Date.now()],
  });
  return rows[0] ?? null;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    const db = await getDb();
    await db.execute({ sql: "DELETE FROM admin_sessions WHERE token_hash = ?", args: [sign(token)] });
  }
  jar.delete(COOKIE);
}
