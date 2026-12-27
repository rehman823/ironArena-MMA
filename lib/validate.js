import { combatPrograms, plans, programs } from "./data.js";

export const enquiryTypes = ["general", "membership", "training", "trial"];
export const statuses = ["new", "contacted", "converted", "closed"];

export function normalisePhone(input) {
  const digits = String(input ?? "").replace(/[\s()-]/g, "");
  const match = digits.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

const clean = (value) => (typeof value === "string" ? value.trim() : "");

export function validateEnquiry(body) {
  const data = {
    type: clean(body.type) || "general",
    name: clean(body.name),
    phone: normalisePhone(body.phone),
    email: clean(body.email).toLowerCase(),
    program: clean(body.program),
    plan: clean(body.plan),
    message: clean(body.message),
  };
  const errors = {};
  const programNames = [...programs, ...combatPrograms].map((p) => p.name);
  if (!enquiryTypes.includes(data.type)) errors.type = "Choose a valid enquiry type.";
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,59}$/u.test(data.name)) errors.name = "Enter your name (2 to 60 letters).";
  if (!data.phone) errors.phone = "Enter a valid 10 digit Indian mobile number.";
  if (data.email.length > 100 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (data.program && !programNames.includes(data.program)) errors.program = "Choose a programme from the list.";
  if (data.plan && !plans.some((p) => p.name === data.plan)) errors.plan = "Choose a membership from the list.";
  if (data.message.length > 1000) errors.message = "Keep your message under 1000 characters.";
  return { data, errors };
}
