import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  first: z.string().trim().min(1).max(80),
  last: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1).max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) return { ok: false, error: "not_configured" };

    const from = process.env["CONTACT_FROM_EMAIL"] || "Elikia Afrika <onboarding@resend.dev>";
    const name = `${data.first} ${data.last}`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: ["info@elikiafrika.org"],
        reply_to: data.email,
        subject: data.subject?.trim() ? `${data.subject} — ${name}` : `New message from ${name}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
${data.subject ? `<p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>` : ""}
<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return { ok: false, error: "send_failed" };
    }
    return { ok: true };
  });
