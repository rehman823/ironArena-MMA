import { getDb, rateLimited } from "@/lib/db";
import { clientKey, fail, readJson, sameOrigin } from "@/lib/security";
import { validateEnquiry } from "@/lib/validate";

const thanks = () => Response.json({ message: "Thanks. Your enquiry has been received." }, { status: 201 });

export async function POST(request) {
  try {
    if (!sameOrigin(request)) return fail("Request blocked.", 403);
    const body = await readJson(request);
    if (!body) return fail("Invalid request.", 400);
    // Honeypot: people never see this field, simple bots fill it.
    if (body.website) return thanks();
    if (!(Number(body.elapsed) >= 2000)) return fail("Please take a moment to check your details and submit again.", 429);

    const { data, errors } = validateEnquiry(body);
    if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 400, { fields: errors });

    // The global bucket still applies if someone spoofs the forwarded address.
    if ((await rateLimited(`enquiry:${clientKey(request)}`, 5, 10 * 60_000)) || (await rateLimited("enquiry:all", 100, 60 * 60_000)))
      return fail("Too many enquiries. Please try again later or call us.", 429);

    const db = await getDb();
    const duplicate = await db.execute({
      sql: "SELECT id FROM enquiries WHERE phone = ? AND email = ? AND type = ? AND program = ? AND plan = ? AND message = ? AND created_at > datetime('now', '-10 minutes')",
      args: [data.phone, data.email, data.type, data.program, data.plan, data.message],
    });
    if (!duplicate.rows.length) {
      await db.execute({
        sql: "INSERT INTO enquiries (type, name, phone, email, program, plan, message) VALUES (?, ?, ?, ?, ?, ?, ?)",
        args: [data.type, data.name, data.phone, data.email, data.program, data.plan, data.message],
      });
    }
    return thanks();
  } catch (error) {
    console.error(error);
    return fail("We could not save your enquiry. Please try again.", 500);
  }
}
