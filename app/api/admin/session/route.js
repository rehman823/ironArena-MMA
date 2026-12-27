import { createSession, destroySession } from "@/lib/auth";
import { getDb, rateLimited } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { clientKey, fail, readJson, sameOrigin } from "@/lib/security";

export async function POST(request) {
  try {
    if (!sameOrigin(request)) return fail("Request blocked.", 403);
    const body = await readJson(request, 2000);
    const username = typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (!username || !password || password.length > 200) return fail("Enter your username and password.", 400);
    if ((await rateLimited(`login:${clientKey(request)}`, 5, 15 * 60_000)) || (await rateLimited("login:all", 50, 15 * 60_000)))
      return fail("Too many attempts. Wait 15 minutes and try again.", 429);

    const db = await getDb();
    const { rows } = await db.execute({ sql: "SELECT * FROM admin_users WHERE username = ?", args: [username] });
    const user = rows[0];
    // Hash even for unknown users so response time does not reveal valid names.
    const valid = verifyPassword(password, user?.password_hash ?? hashPassword("unused"));
    if (!user || !valid) return fail("Incorrect username or password.", 401);
    await createSession(user.id, request);
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return fail("Login is unavailable. Check the server configuration.", 500);
  }
}

export async function DELETE(request) {
  if (!sameOrigin(request)) return fail("Request blocked.", 403);
  await destroySession();
  return Response.json({ ok: true });
}
