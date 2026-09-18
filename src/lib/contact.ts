export type ContactInput = {
  first: string;
  last: string;
  email: string;
  message: string;
};

// Browser-side submission: no server required, the message is delivered by
// FormSubmit (free) to info@elikiafrika.org.
const ENDPOINT = "https://formsubmit.co/ajax/info@elikiafrika.org";

export async function sendContactMessage(data: ContactInput): Promise<{ ok: boolean }> {
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        name: `${data.first} ${data.last}`,
        email: data.email,
        message: data.message,
        _subject: `New message from ${data.first} ${data.last} — elikiafrika.org`,
        _template: "table",
        _captcha: "false",
      }),
    });
    if (!response.ok) return { ok: false };
    const payload = (await response.json()) as { success?: boolean | string };
    return { ok: payload.success === true || payload.success === "true" };
  } catch {
    return { ok: false };
  }
}
