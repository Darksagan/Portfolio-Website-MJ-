/** Options on the contact form, shared by the page and the sending route. */
export const needs = ["Free social media audit", "UGC videos", "Social media management", "Both", "A website", "Hiring for a role"] as const;

export type Fields = { need: string; name: string; email: string; link: string; note: string };
export type Errors = Partial<Record<keyof Fields, string>>;

const limits: Record<keyof Fields, number> = { need: 60, name: 100, email: 200, link: 500, note: 3000 };

export function clean(input: Record<string, unknown>): Fields {
  const get = (k: keyof Fields) => (typeof input[k] === "string" ? (input[k] as string).trim().slice(0, limits[k]) : "");
  return { need: get("need"), name: get("name").replace(/\s+/g, " "), email: get("email"), link: get("link"), note: get("note") };
}

export function check(f: Fields): Errors {
  const e: Errors = {};
  if (!(needs as readonly string[]).includes(f.need)) e.need = "Choose what you need.";
  if (!f.name) e.name = "Add your name.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(f.email)) e.email = "Add an email address we can reply to.";
  if (f.need === needs[0] && !f.link) e.link = "Add at least one account or your website, so we have something to audit.";
  return e;
}

export const asText = (f: Fields) => `Looking for: ${f.need}\nName: ${f.name}\nEmail: ${f.email}\nAccounts and website: ${f.link || "none given"}\n\n${f.note || "No extra notes."}`;
