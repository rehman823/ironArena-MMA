import { mkdirSync } from "node\:fs";
import { createClient } from "@libsql/client";
import { combatPrograms, plans, programs } from "./data.js";

const schema = [
`CREATE TABLE IF NOT EXISTS admin_users (     id INTEGER PRIMARY KEY,     username TEXT NOT NULL UNIQUE,     password_hash TEXT NOT NULL,     created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP   )`,

`CREATE TABLE IF NOT EXISTS admin_sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  )`,

`CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    program TEXT NOT NULL DEFAULT '',
    plan TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

`CREATE TABLE IF NOT EXISTS membership_plans (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    months INTEGER NOT NULL,
    details TEXT NOT NULL,
    position INTEGER NOT NULL
  )`,

`CREATE TABLE IF NOT EXISTS training_programs (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    details TEXT NOT NULL,
    position INTEGER NOT NULL
  )`,

"CREATE TABLE IF NOT EXISTS rate_limits (bucket TEXT NOT NULL, created_at INTEGER NOT NULL)",

"CREATE INDEX IF NOT EXISTS rate_bucket ON rate_limits(bucket, created_at)",
];

// lib/data.js is the source of truth for the catalogue.
// Enquiries and admin users are never deleted during seeding.
function seed() {
const program = (p, category, position) => ({
sql: "INSERT INTO training_programs VALUES (?, ?, ?, ?, ?)",
args: [p.slug, p.name, category, JSON.stringify(p), position],
});

return [
"DELETE FROM membership_plans",
"DELETE FROM training_programs",

```
...plans.map((p, i) => ({
  sql: "INSERT INTO membership_plans VALUES (?, ?, ?, ?, ?, ?)",
  args: [p.slug, p.name, p.price, p.months, JSON.stringify(p), i],
})),

...programs.map((p, i) => program(p, "fitness", i)),
...combatPrograms.map((p, i) => program(p, "combat", i)),
```

];
}

async function open() {
let url = process.env.GYM_TURSO_DATABASE_URL;

if (!url) {
// Vercel has no persistent disk, so a local file must never be used there.
if (process.env.VERCEL) {
throw new Error(
"Set GYM_TURSO_DATABASE_URL and GYM_TURSO_AUTH_TOKEN in Vercel"
);
}

```
mkdirSync("data", { recursive: true });
url = "file:data/iron-arena.db";
```

}

const db = createClient({
url,
authToken: process.env.GYM_TURSO_AUTH_TOKEN,
});

await db.batch([...schema, ...seed()], "write");

return db;
}

export function getDb() {
globalThis.ironArenaDb ??= open().catch((error) => {
globalThis.ironArenaDb = undefined;
throw error;
});

return globalThis.ironArenaDb;
}

async function catalogue(sql, args = []) {
const db = await getDb();
const { rows } = await db.execute({ sql, args });

return rows.map((row) => JSON.parse(row\.details));
}

export const getPlans = () =>
catalogue("SELECT details FROM membership_plans ORDER BY position");

export const getPrograms = (category) =>
catalogue(
"SELECT details FROM training_programs WHERE category = ? ORDER BY position",
[category]
);

/\*\* Returns true when the bucket has used up its allowance; otherwise records a hit. \*/
export async function rateLimited(bucket, max, windowMs) {
const db = await getDb();
const now = Date.now();

await db.execute({
sql: "DELETE FROM rate_limits WHERE created_at < ?",
args: [now - 24 \* 60 \* 60 \* 1000],
});

// One statement, so parallel serverless requests cannot both slip past the limit.
const { rowsAffected } = await db.execute({
sql: "INSERT INTO rate_limits SELECT ?, ? WHERE (SELECT COUNT(\*) FROM rate_limits WHERE bucket = ? AND created_at > ?) < ?",
args: [bucket, now, bucket, now - windowMs, max],
});

return rowsAffected === 0;
}
