import { getAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { fail } from "@/lib/security";
import { enquiryTypes, statuses } from "@/lib/validate";

export async function GET(request) {
  if (!(await getAdmin())) return fail("Please sign in.", 401);
  const params = new URL(request.url).searchParams;
  const where = [];
  const values = [];
  const q = params.get("q")?.trim().slice(0, 100);
  if (q) {
    const like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    where.push(
      "(" + ["name", "phone", "email", "program", "plan", "message"].map((c) => `${c} LIKE ? ESCAPE '\\'`).join(" OR ") + ")",
    );
    values.push(like, like, like, like, like, like);
  }
  if (statuses.includes(params.get("status"))) {
    where.push("status = ?");
    values.push(params.get("status"));
  }
  if (enquiryTypes.includes(params.get("type"))) {
    where.push("type = ?");
    values.push(params.get("type"));
  }
  const page = Math.max(1, Number.parseInt(params.get("page"), 10) || 1);
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const db = await getDb();
  const count = await db.execute({ sql: `SELECT COUNT(*) AS total FROM enquiries ${clause}`, args: values });
  const { total } = count.rows[0];
  const { rows } = await db.execute({
    sql: `SELECT * FROM enquiries ${clause} ORDER BY id DESC LIMIT 20 OFFSET ?`,
    args: [...values, (page - 1) * 20],
  });
  return Response.json(
    { rows, total, pages: Math.max(1, Math.ceil(total / 20)) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
