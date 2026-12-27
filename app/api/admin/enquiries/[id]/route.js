import { getAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { fail, readJson, sameOrigin } from "@/lib/security";
import { statuses } from "@/lib/validate";

async function guard(request, params) {
  if (!sameOrigin(request)) return { response: fail("Request blocked.", 403) };
  if (!(await getAdmin())) return { response: fail("Please sign in.", 401) };
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) return { response: fail("Invalid enquiry.", 400) };
  return { id };
}

export async function PATCH(request, { params }) {
  const { id, response } = await guard(request, params);
  if (response) return response;
  const body = await readJson(request, 500);
  if (!statuses.includes(body?.status)) return fail("Invalid status.", 400);
  const db = await getDb();
  const result = await db.execute({ sql: "UPDATE enquiries SET status = ? WHERE id = ?", args: [body.status, id] });
  return result.rowsAffected ? Response.json({ ok: true }) : fail("Enquiry not found.", 404);
}

export async function DELETE(request, { params }) {
  const { id, response } = await guard(request, params);
  if (response) return response;
  const db = await getDb();
  const result = await db.execute({ sql: "DELETE FROM enquiries WHERE id = ?", args: [id] });
  return result.rowsAffected ? Response.json({ ok: true }) : fail("Enquiry not found.", 404);
}
