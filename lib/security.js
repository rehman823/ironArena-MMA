import { createHmac } from "node:crypto";

export function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32 || value.startsWith("replace-")) {
    throw new Error("Set SESSION_SECRET (32+ random characters) in .env.local");
  }
  return value;
}

export const sign = (value) => createHmac("sha256", secret()).update(value).digest("hex");

export const clientKey = (request) =>
  sign(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local");

/** Rejects cross-site form posts. */
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export const fail = (error, status, extra) => Response.json({ error, ...extra }, { status });

export async function readJson(request, limit = 10_000) {
  const text = await request.text();
  if (text.length > limit) return null;
  try {
    const body = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}
