import { Facebook, Instagram, Linkedin, Mail, MapPin, Menu, Phone, Youtube } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { subscribeToNewsletter } from "../lib/newsletter";
import { Link } from "react-router-dom";
import { assetUrl } from "../lib/asset-url";
import { ORG_ADDRESS_LINES } from "../lib/organization";
import { LanguageSwitcher } from "./language-switcher";

const logoUrl = assetUrl("/assets/cropped-Elia_logo_Elikia_Afrika_2025-1-1-scaled-1-100x100.png");

const navItems = [
  { label: "Home", to: "/" },
  { label: "Who we are", to: "/who-we-are" },
  { label: "Our founder", to: "/about-the-founder" },
  { label: "What we do", to: "/what-we-do" },
  { label: "Blog", to: "/blog" },
  { label: "Newsletters", to: "/newsletters" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/109156530/admin/dashboard/", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61579796466118", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@elikiafrika", icon: Youtube },
  { label: "TikTok", href: "https://vm.tiktok.com/ZS9hHpEKc9MFQ-jUN9k/", icon: "tiktok" },
  { label: "Instagram", href: "https://www.instagram.com/elikiafrika_0fficial?igsh=Y3NodmN2ZmZzNDNq", icon: Instagram },
] as const;

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M15.4 3c.3 1.8 1.3 3.1 3.1 3.8.7.3 1.4.4 2.1.4v3.1c-1.8 0-3.5-.5-5-1.5v6.5a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.7 2.7 0 1 0 1.4 2.4V3h2.9Z" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-night">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/15 bg-night/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-1 px-3 sm:gap-4 sm:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-0 sm:gap-3" aria-label="Elikia Afrika home">
            <img src={logoUrl} alt="Elikia Afrika" width={52} height={52} className="size-12 shrink-0 rounded-md object-cover" />
            <div className="hidden min-w-0 leading-none sm:block">
              <span className="block truncate font-display text-lg font-semibold text-cream">Elikia Afrika</span>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-cream/75 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="transition-colors hover:text-cyan">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <Link to="/get-involved#donate" className="inline-flex rounded-full bg-cyan px-2 py-2.5 text-xs font-semibold text-night transition-colors hover:bg-cream sm:px-4 sm:text-sm">Donate</Link>
            <Link to="/get-involved" className="inline-flex rounded-full bg-cyan px-2 py-2.5 text-xs font-semibold text-night transition-colors hover:bg-cream sm:px-5 sm:text-sm">Get involved</Link>
            <details className="relative lg:hidden">
              <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-cream/20 text-cream" aria-label="Open navigation"><Menu size={19} /></summary>
              <nav className="absolute right-0 top-12 w-56 rounded-lg border border-cream/15 bg-night p-3 text-sm text-cream shadow-2xl">
                {navItems.map((item) => <Link key={item.to} to={item.to} className="block rounded-md px-3 py-2.5 hover:bg-cream/10">{item.label}</Link>)}
              </nav>
            </details>
          </div>
        </div>
      </header>

      {children}

      <footer className="bg-night text-cream/65">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img src={logoUrl} alt="Elikia Afrika" width={64} height={64} className="size-16 rounded-md object-cover" />
              <p className="mt-5 max-w-md text-sm leading-relaxed">A grassroots initiative rooted in Goma, working for protection, ethical leadership, social cohesion and dignity in eastern DR Congo.</p>
              <div className="mt-6 flex items-center gap-3" aria-label="Social media links">
                {socialLinks.map((social) => {
                  const Icon = social.icon === "tiktok" ? TikTokIcon : social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="grid size-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-cyan hover:bg-cyan hover:text-night"
                    >
                      <Icon size={17} strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
              <NewsletterSignup />
            </div>
            <div className="md:col-span-3">
              <p className="eyebrow text-cyan">Explore</p>
              <div className="mt-4 grid gap-2 text-sm">{navItems.map((item) => <Link key={item.to} to={item.to} className="hover:text-cyan">{item.label}</Link>)}</div>
              <Link to="/get-involved#donate" className="mt-5 inline-flex rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-cream">Donate</Link>
            </div>
            <address className="not-italic md:col-span-4">
              <p className="eyebrow text-cyan">Get in touch</p>
              <div className="mt-4 grid gap-3 text-sm">
                <span className="flex gap-2"><MapPin size={17} className="mt-0.5 shrink-0 text-cyan" /><span>{ORG_ADDRESS_LINES.map((line) => <span key={line} className="block">{line}</span>)}</span></span>
                <a href="mailto:info@elikiafrika.org" className="flex gap-2 hover:text-cyan"><Mail size={17} className="shrink-0 text-cyan" />info@elikiafrika.org</a>
                <a href="tel:+243993755270" className="flex gap-2 hover:text-cyan"><Phone size={17} className="shrink-0 text-cyan" />+243 993 755 270</a>
              </div>
            </address>
          </div>
          <div className="mt-12 border-t border-cream/10 pt-6 text-xs text-cream/40"><span>© 2026 Elikia Afrika. All rights reserved.</span></div>
        </div>
      </footer>
    </div>
  );
}

function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("newsletter-email");
    if (typeof email !== "string" || !email.trim()) return;
    setStatus("sending");
    const success = await subscribeToNewsletter(email.trim());
    setStatus(success ? "sent" : "error");
    if (success) form.reset();
  }

  return <div className="mt-8 max-w-md"><p className="eyebrow text-cyan">Newsletter</p><p className="mt-3 text-sm">Receive our latest updates by email.</p><form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" name="newsletter-email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-cream/20 bg-cream/10 px-4 py-2.5 text-sm text-cream outline-none placeholder:text-cream/40 focus:border-cyan" /><button type="submit" disabled={status === "sending"} className="rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-cream disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Sending..." : "Subscribe"}</button></form>{status === "sent" && <p role="status" className="mt-2 text-sm text-cyan">You are subscribed. Thank you.</p>}{status === "error" && <p role="alert" className="mt-2 text-sm text-cyan">We could not subscribe you. Please try again.</p>}</div>;
}
