import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Menu, Phone } from "lucide-react";
import type { ReactNode } from "react";
import logoAsset from "../assets/elikia-afrika-logo.png.asset.json";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Who we are", to: "/who-we-are" },
  { label: "What we do", to: "/what-we-do" },
  { label: "Blog", to: "/blog" },
  { label: "Get involved", to: "/get-involved" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-night">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/15 bg-night/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Elikia Afrika home">
            <img src={logoAsset.url} alt="Elikia Afrika" width={52} height={52} className="size-12 shrink-0 rounded-md object-cover" />
            <div className="min-w-0 leading-none">
              <span className="block truncate font-display text-lg font-semibold text-cream">Elikia Afrika</span>
              <span className="mt-1.5 block truncate text-[10px] uppercase tracking-[0.22em] text-cyan">Goma · North Kivu</span>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-cream/75 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} activeProps={{ className: "text-cyan" }} className="transition-colors hover:text-cyan">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link to="/get-involved" className="hidden rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-cream sm:inline-flex">Get involved</Link>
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
              <img src={logoAsset.url} alt="Elikia Afrika" width={64} height={64} className="size-16 rounded-md object-cover" />
              <p className="mt-5 max-w-md text-sm leading-relaxed">A grassroots initiative rooted in Goma, working for protection, ethical leadership, social cohesion and dignity in eastern DR Congo.</p>
            </div>
            <div className="md:col-span-3">
              <p className="eyebrow text-cyan">Explore</p>
              <div className="mt-4 grid gap-2 text-sm">{navItems.map((item) => <Link key={item.to} to={item.to} className="hover:text-cyan">{item.label}</Link>)}</div>
            </div>
            <address className="not-italic md:col-span-4">
              <p className="eyebrow text-cyan">Get in touch</p>
              <div className="mt-4 grid gap-3 text-sm">
                <span className="flex gap-2"><MapPin size={17} className="mt-0.5 shrink-0 text-cyan" />15 Avenue Alindi, Himbi, Goma, DRC</span>
                <a href="mailto:info@elikiafrika.org" className="flex gap-2 hover:text-cyan"><Mail size={17} className="shrink-0 text-cyan" />info@elikiafrika.org</a>
                <a href="tel:+243993755270" className="flex gap-2 hover:text-cyan"><Phone size={17} className="shrink-0 text-cyan" />+243 993 755 270</a>
              </div>
            </address>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row"><span>© 2026 Elikia Afrika. All rights reserved.</span><a href="https://oredytech.com" target="_blank" rel="noreferrer" className="hover:text-cream">Fièrement conçu par Oredy TECHNOLOGIES</a></div>
        </div>
      </footer>
    </div>
  );
}