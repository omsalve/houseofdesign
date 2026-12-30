"use server";

const fields = ["name", "city", "type", "email", "area", "budget", "timeline", "message"] as const;
type Values = Record<(typeof fields)[number], string>;
export type BriefState = { values?: Values; message?: string; error?: string };

export async function prepareBrief(_: BriefState, data: FormData): Promise<BriefState> {
  const values = Object.fromEntries(fields.map((field) => [field, String(data.get(field) ?? "").trim()])) as Values;
  if (!values.name || !values.city || !["Residence", "Workplace", "Other"].includes(values.type)) {
    return { values, error: "Please include your name, city and type of space." };
  }
  if (fields.some((f) => values[f].length > (f === "message" ? 700 : 120))) {
    return { values, error: "Please keep the project note under 700 characters and the other fields under 120." };
  }
  const message = [
    `Hello House of Design, I’m ${values.name}. I’d love to discuss a ${values.type.toLowerCase()} project in ${values.city}.`,
    values.email && `Reply email: ${values.email}`,
    values.area && `Approximate area: ${values.area}`,
    values.budget && `Budget: ${values.budget}`,
    values.timeline && `Timeline: ${values.timeline}`,
    values.message,
  ]
    .filter(Boolean)
    .join("\n\n");
  return { values, message };
}
