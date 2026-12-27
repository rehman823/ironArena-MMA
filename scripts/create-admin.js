import { getDb } from "../lib/db.js";
import { hashPassword } from "../lib/password.js";

const username = process.env.ADMIN_USERNAME?.trim();
const password = process.env.ADMIN_PASSWORD ?? "";

if (!username || password.length < 12 || password.startsWith("replace-")) {
  console.error("Set ADMIN_USERNAME and ADMIN_PASSWORD (12+ characters) in .env.local first.");
  process.exit(1);
}

const db = await getDb();
await db.batch(
  [
    {
      sql: "INSERT INTO admin_users (username, password_hash) VALUES (?, ?) ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash",
      args: [username, hashPassword(password)],
    },
    {
      sql: "DELETE FROM admin_sessions WHERE user_id = (SELECT id FROM admin_users WHERE username = ?)",
      args: [username],
    },
  ],
  "write",
);
console.log(`Using ${process.env.TURSO_DATABASE_URL ? "the Turso database" : "the local file database"}.`);
console.log(`Admin "${username}" is ready. You can now remove ADMIN_PASSWORD from .env.local.`);
