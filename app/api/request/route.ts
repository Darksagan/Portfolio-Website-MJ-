import { asText, check, clean } from "@/lib/request";
import { site } from "@/lib/site";

const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const seen = new Map<string, number[]>(); // per server instance: slows bursts, not a hard limit

function tooMany(ip: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  seen.set(ip, recent);
  return recent.length > MAX;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) return Response.json({ error: "origin" }, { status: 403 });

  const raw = await request.text();
  if (raw.length > 10_000) return Response.json({ error: "size" }, { status: 413 });
  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    input = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "format" }, { status: 400 });
  }

  // Hidden field that only bots fill in. Say yes, send nothing.
  if (input.company) return Response.json({ ok: true });

  const fields = clean(input);
  const errors = check(fields);
  if (Object.keys(errors).length) return Response.json({ error: "fields", errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return Response.json({ error: "busy" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set, so nothing was sent.");
    return Response.json({ error: "setup" }, { status: 503 });
  }

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "LTP website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || site.email],
        reply_to: fields.email,
        subject: `${fields.need}: ${fields.name}`,
        text: asText(fields),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) {
      console.error("Contact form: Resend answered", sent.status);
      return Response.json({ error: "send" }, { status: 502 });
    }
  } catch {
    console.error("Contact form: could not reach Resend.");
    return Response.json({ error: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
