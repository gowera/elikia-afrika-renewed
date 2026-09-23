const API = "https://elikiafrika.org/wp-json/blockenberg/v1/subscribe";

export async function subscribeToNewsletter(email: string): Promise<boolean> {
  try {
    const response = await fetch(API, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ email, website: "" }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export type VolunteerApplication = {
  first: string;
  last: string;
  email: string;
  phone: string;
  availability: string;
  skills: string;
  message: string;
};

export async function sendVolunteerApplication(data: VolunteerApplication): Promise<boolean> {
  try {
    const response = await fetch("https://formsubmit.co/ajax/info@elikiafrika.org", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        name: `${data.first} ${data.last}`,
        email: data.email,
        phone: data.phone,
        availability: data.availability,
        skills: data.skills,
        message: data.message,
        _subject: `Volunteer application from ${data.first} ${data.last} - elikiafrika.org`,
        _template: "table",
        _captcha: "false",
      }),
    });
    if (!response.ok) return false;
    const payload = (await response.json()) as { success?: boolean | string };
    return payload.success === true || payload.success === "true";
  } catch {
    return false;
  }
}
