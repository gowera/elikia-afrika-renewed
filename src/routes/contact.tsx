import { assetUrl } from "../lib/asset-url";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ActionButton } from "../components/action-button";
import { SiteShell } from "../components/site-shell";
import { assetUrl } from "../lib/asset-url";
import { sendContactMessage } from "../lib/contact";
import { ORG_ADDRESS_LINES } from "../lib/organization";
import heroAsset from "../assets/health-centre.asset.json";

/*
  head: () => ({ meta: [
    { title: "Contact | Elikia Afrika" },
    { name: "description", content: "Contact Elikia Afrika in Himbi, Goma, DRC to learn more, partner with us or support conflict-affected communities." },
    { property: "og:title", content: "Contact | Elikia Afrika" },
    { property: "og:description", content: "Get in touch with Elikia Afrika in Goma and stand with communities building peace and dignity." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
*/

const contactSchema = z.object({ first: z.string().trim().min(1).max(80), last: z.string().trim().min(1).max(80), email: z.string().trim().email().max(255), message: z.string().trim().min(1).max(1500) });

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const result = contactSchema.safeParse({ first: form.get("first"), last: form.get("last"), email: form.get("email"), message: form.get("message") });
    if (!result.success) { setStatus("invalid"); return; }
    setStatus("sending");
    try {
      const response = await sendContactMessage(result.data);
      if (response.ok) { setStatus("sent"); formEl.reset(); } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }
  return <SiteShell><main className="pt-20">
    <section className="relative isolate min-h-[58svh] overflow-hidden"><img src={assetUrl(heroAsset.url)} alt="A health centre serving communities in North Kivu" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-night/65" /><div className="relative mx-auto flex min-h-[58svh] max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 md:pb-20"><p className="eyebrow text-cyan">Contact</p><h1 className="mt-5 max-w-[12ch] font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none text-cream">Get in touch.</h1><p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Connect with our team in Goma to learn, partner or stand alongside the communities we serve.</p></div></section>
    <section className="bg-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5"><p className="eyebrow text-bordeaux">Elikia Afrika</p><h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">We would like to hear from you.</h2><address className="mt-10 grid gap-5 not-italic"><div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-cyan"><MapPin size={20} /></span><div><strong className="font-display">Visit us</strong><p className="mt-1 text-night/65">{ORG_ADDRESS_LINES.map((line) => <span key={line} className="block">{line}</span>)}</p></div></div><a href="mailto:info@elikiafrika.org" className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-cyan"><Mail size={20} /></span><div><strong className="font-display">Email</strong><p className="mt-1 text-night/65 hover:text-bordeaux">info@elikiafrika.org</p></div></a><a href="tel:+243993755270" className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-cyan"><Phone size={20} /></span><div><strong className="font-display">Call</strong><p className="mt-1 text-night/65 hover:text-bordeaux">+243 993 755 270</p></div></a></address></div>
      <div className="rounded-lg bg-night p-7 text-cream md:p-10 lg:col-span-7"><p className="eyebrow text-cyan">Message us</p><form className="mt-7 grid gap-5 sm:grid-cols-2" onSubmit={submit} noValidate><label className="grid gap-2 text-sm font-semibold">First name<input name="first" required maxLength={80} autoComplete="given-name" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold">Last name<input name="last" required maxLength={80} autoComplete="family-name" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Email<input name="email" type="email" required maxLength={255} autoComplete="email" className="rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Message<textarea name="message" required maxLength={1500} rows={7} className="resize-y rounded-md border border-cream/20 bg-cream/10 px-4 py-3 text-cream outline-none focus:border-cyan" /></label>{status === "invalid" && <p role="alert" aria-live="assertive" className="text-sm text-cyan sm:col-span-2">Please complete every field with a valid email address.</p>}{status === "sent" && <p role="status" aria-live="polite" className="text-sm text-cyan sm:col-span-2">Thank you. Your message has been sent to info@elikiafrika.org.</p>}{status === "error" && <p role="alert" aria-live="assertive" className="text-sm text-cyan sm:col-span-2">Your message could not be sent. Please email info@elikiafrika.org directly.</p>}<ActionButton type="submit" disabled={status === "sending"} className="w-fit sm:col-span-2">{status === "sending" ? "Sending…" : "Submit"}</ActionButton></form></div>
    </div></section>
  </main></SiteShell>;
}