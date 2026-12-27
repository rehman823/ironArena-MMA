"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

const types = [["general", "General enquiry"], ["trial", "Free trial"], ["membership", "Membership"], ["training", "Training"]];

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-bold uppercase tracking-widest">{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function EnquiryForm({ programs, plans, initial }) {
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const started = useRef(0);

  useEffect(() => {
    started.current = Date.now();
    setReady(true);
  }, []);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setResult(null);
    setErrors({});
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), elapsed: Date.now() - started.current }),
      });
      const body = await response.json();
      if (response.ok) {
        form.reset();
        setResult({ ok: true, text: body.message });
      } else {
        setErrors(body.fields ?? {});
        setResult({ ok: false, text: body.error });
      }
    } catch {
      setResult({ ok: false, text: "Network problem. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  const props = (name) => ({ id: name, name, className: "field", "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined });

  return (
    <form onSubmit={submit} method="post" className="grid gap-5 sm:grid-cols-2">
      <Field label="Name" name="name" error={errors.name}><input {...props("name")} required minLength={2} maxLength={60} autoComplete="name" /></Field>
      <Field label="Mobile number" name="phone" error={errors.phone}><input {...props("phone")} type="tel" required maxLength={16} autoComplete="tel" placeholder="98XXXXXXXX" /></Field>
      <Field label="Email" name="email" error={errors.email}><input {...props("email")} type="email" required maxLength={100} autoComplete="email" /></Field>
      <Field label="Enquiry type" name="type" error={errors.type}>
        <select {...props("type")} defaultValue={initial.type}>{types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      </Field>
      <Field label="Preferred program" name="program" error={errors.program}>
        <select {...props("program")} defaultValue={initial.program}><option value="">No preference</option>{programs.map((p) => <option key={p}>{p}</option>)}</select>
      </Field>
      <Field label="Preferred membership" name="plan" error={errors.plan}>
        <select {...props("plan")} defaultValue={initial.plan}><option value="">Not sure yet</option>{plans.map((p) => <option key={p}>{p}</option>)}</select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Message (optional)" name="message" error={errors.message}><textarea {...props("message")} rows={5} maxLength={1000} /></Field>
      </div>
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-sm text-zinc-500 sm:col-span-2">We use these details only to respond to your enquiry.</p>
      <button type="submit" disabled={!ready || busy} className="inline-flex min-h-12 items-center justify-center gap-2 bg-red-600 px-8 font-bold uppercase tracking-widest hover:bg-red-700 disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
        {busy && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {busy ? "Sending…" : "Send Enquiry"}
      </button>
      <div role="status" aria-live="polite" className="sm:col-span-2">
        {result && (
          <p className={`flex gap-3 border p-4 ${result.ok ? "border-amber-500 text-amber-200" : "border-red-600 text-red-300"}`}>
            {result.ok ? <CircleCheck aria-hidden className="size-6 shrink-0" /> : <CircleAlert aria-hidden className="size-6 shrink-0" />}
            {result.text}
          </p>
        )}
      </div>
    </form>
  );
}
