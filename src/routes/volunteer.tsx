import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ActionButton } from "../components/action-button";
import { SiteShell } from "../components/site-shell";
import { sendVolunteerApplication } from "../lib/newsletter";

const volunteerSchema = z.object({
  first: z.string().trim().min(1).max(80),
  last: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40),
  availability: z.string().trim().min(1).max(120),
  skills: z.string().trim().min(1).max(500),
  message: z.string().trim().min(1).max(1500),
});

export function VolunteerPage() {
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const result = volunteerSchema.safeParse(Object.fromEntries(form.entries()));
    if (!result.success) { setStatus("invalid"); return; }
    setStatus("sending");
    const success = await sendVolunteerApplication(result.data);
    setStatus(success ? "sent" : "error");
    if (success) formEl.reset();
  }

  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32"><p className="eyebrow text-cyan">Volunteer</p><h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none">Join the work.</h1><p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Tell us about yourself, your skills and the time you can offer to communities in eastern DRC.</p></div></section>
    <section className="bg-cream"><div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28"><div className="rounded-lg bg-night p-7 text-cream md:p-10"><p className="eyebrow text-cyan">Application form</p><form className="mt-7 grid gap-5 sm:grid-cols-2" onSubmit={submit} noValidate><label className="grid gap-2 text-sm font-semibold">First name<input name="first" required maxLength={80} autoComplete="given-name" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold">Last name<input name="last" required maxLength={80} autoComplete="family-name" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold">Email<input name="email" type="email" required maxLength={255} autoComplete="email" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold">Phone<input name="phone" maxLength={40} autoComplete="tel" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Availability<input name="availability" required maxLength={120} placeholder="For example: 4 hours per week" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none placeholder:text-cream/40 focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Skills and experience<textarea name="skills" required maxLength={500} rows={4} className="resize-y rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Why would you like to volunteer?<textarea name="message" required maxLength={1500} rows={6} className="resize-y rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label>{status === "invalid" && <p role="alert" className="text-sm text-cyan sm:col-span-2">Please complete the required fields with a valid email address.</p>}{status === "sent" && <p role="status" className="text-sm text-cyan sm:col-span-2">Thank you. Your application has been sent to info@elikiafrika.org.</p>}{status === "error" && <p role="alert" className="text-sm text-cyan sm:col-span-2">Your application could not be sent. Please email info@elikiafrika.org directly.</p>}<ActionButton type="submit" disabled={status === "sending"} className="w-fit sm:col-span-2">{status === "sending" ? "Sending..." : "Send application"}</ActionButton></form></div></div></section>
  </main></SiteShell>;
}
