"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { asText, check, clean, needs, type Errors, type Fields } from "@/lib/request";
import { site } from "@/lib/site";

/** /contact?for=ugc preselects the matching option. */
const fromUrl: Record<string, string> = { ugc: needs[1], social: needs[2], both: needs[3], web: needs[4], hiring: needs[5] };
const readUrl = () => new URLSearchParams(window.location.search).get("for") ?? "";
const input = "mt-1.5 w-full rounded-lg border-2 bg-white px-4 py-3 text-lg font-normal";

export function BriefForm() {
  const asked = useSyncExternalStore(() => () => {}, readUrl, () => "");
  const [picked, setPicked] = useState<string | null>(null);
  const need = picked ?? fromUrl[asked] ?? needs[0];
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [last, setLast] = useState<Fields | null>(null);
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const audit = need === needs[0];

  const showErrors = (e: Errors) => {
    setErrors(e);
    const first = (["name", "email", "link"] as const).find((k) => e[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
  };

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(ev.currentTarget));
    const fields = clean({ ...data, need });
    const found = check(fields);
    showErrors(found);
    if (Object.keys(found).length) return;
    setLast(fields);
    setCopied(false);
    setState("sending");
    try {
      const r = await fetch("/api/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...fields, company: data.company }), signal: AbortSignal.timeout(20_000) });
      if (r.status === 422) { setState("idle"); showErrors((await r.json()).errors ?? {}); return; }
      setState(r.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent" && last) {
    return (
      <div ref={(el) => el?.focus()} tabIndex={-1} role="status" className="self-start outline-none rounded-2xl bg-ink p-7 text-white on-dark md:p-10">
        <h2 className="t-1">Got it, {last.name.split(" ")[0]}.</h2>
        <p className="lede mt-4">{last.need === needs[0] ? "We'll go through your accounts and website, then email the audit" : "We'll read it properly and reply"} to <strong className="[overflow-wrap:anywhere]">{last.email}</strong>.</p>
        <button type="button" className="btn btn-line mt-7" onClick={() => { setState("idle"); setPicked(null); }}>Send another</button>
      </div>
    );
  }

  const field = (name: "name" | "email" | "link", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={name} className="font-bold">{label}</label>
      <input id={name} name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} className={`${input} ${errors[name] ? "border-rust" : "border-ink/60"}`} {...props} />
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 font-semibold text-rust">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid content-start gap-6">
      <fieldset>
        <legend className="font-bold">What do you need?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {needs.map((n) => (
            <label key={n} className={`cursor-pointer rounded-lg px-4 py-2.5 font-semibold has-focus-visible:outline-3 has-focus-visible:outline-rust ${n === need ? "bg-ink text-white" : "bg-stone hover:bg-steel"}`}>
              <input type="radio" name="need" value={n} checked={n === need} onChange={() => setPicked(n)} className="sr-only" />{n}
            </label>
          ))}
        </div>
      </fieldset>
      {field("name", "Your name", { autoComplete: "name", maxLength: 100 })}
      {field("email", "Your email", { type: "email", autoComplete: "email", maxLength: 200 })}
      {field("link", audit ? "Your social accounts and website" : "Your social accounts and website (optional)", { placeholder: "@yourbrand, yourbrand.com", autoCapitalize: "none", maxLength: 500 })}
      <div>
        <label htmlFor="note" className="font-bold">Anything we should know? <span className="font-normal">(optional)</span></label>
        <textarea id="note" name="note" rows={4} maxLength={3000} className={`${input} border-ink/60`} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <button disabled={state === "sending"} className="btn btn-ink w-full sm:w-auto">{state === "sending" ? "Sending" : audit ? "Send for my free audit" : "Send"}</button>
        <p className="mt-3 text-base leading-snug">We only use your details to reply to you.</p>
      </div>
      <div role="alert">
        {state === "failed" && last && (
          <div className="rounded-xl bg-amber p-5 leading-snug">
            <p className="text-lg font-bold">That didn&apos;t send, but nothing you typed is lost.</p>
            <p className="mt-1">Try again, or email it to {site.email}. We&apos;ve filled it in for you.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="btn btn-ink" href={`mailto:${site.email}?subject=${encodeURIComponent(`${last.need}: ${last.name}`)}&body=${encodeURIComponent(asText(last))}`}>Open my email</a>
              <button type="button" className="btn btn-line" onClick={() => navigator.clipboard.writeText(asText(last)).then(() => setCopied(true)).catch(() => {})}>{copied ? "Copied" : "Copy the message"}</button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
