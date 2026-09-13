import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Menu } from "lucide-react";
import heroAsset from "../assets/elikia-hero.jpg.asset.json";
import contextAsset from "../assets/elikia-context.jpg.asset.json";
import classroomAsset from "../assets/elikia-classroom.jpg.asset.json";
import dialogueAsset from "../assets/elikia-dialogue.jpg.asset.json";
import careAsset from "../assets/elikia-care.jpg.asset.json";
import womenAsset from "../assets/elikia-women.jpg.asset.json";
import volunteersAsset from "../assets/elikia-volunteers.jpg.asset.json";
import logoAsset from "../assets/elikia-afrika-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elikia Afrika | Peace and Dignity in Eastern DRC" },
      { name: "description", content: "Elikia Afrika protects and strengthens conflict-affected communities through education, mental health support, dialogue and peacebuilding in Goma, DRC." },
      { property: "og:title", content: "Elikia Afrika | Peace and Dignity in Eastern DRC" },
      { property: "og:description", content: "Community-led education, protection, mental health support and peacebuilding rooted in Goma, DRC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const actions = [
  { number: "01", title: "Peace & dialogue", text: "Inclusive spaces bring elders, women, youth and local leaders together to address grievances, support reconciliation and rebuild trust." },
  { number: "02", title: "Mental health", text: "Community-based psychosocial support helps people process trauma, loss and uncertainty with safety, care and dignity." },
  { number: "03", title: "Women & children", text: "Safe spaces, peace education and peer-led initiatives help prevent gender-based violence and protect those most affected by conflict." },
  { number: "04", title: "Youth leadership", text: "Young peace ambassadors learn civic responsibility, negotiation and non-violent conflict resolution to respond to local tensions." },
];

const values = [
  ["Vision", "A DRC transformed through ethical leadership that inspires the world."],
  ["Mission", "Protect, strengthen and connect conflict-affected communities."],
  ["Responsibility", "Acting alongside communities, never above them."],
  ["Truth-telling", "Facing local realities with honesty and courage."],
  ["Accountability", "Building leadership grounded in fairness and justice."],
  ["Dignity", "Keeping women and children at the centre of every response."],
];

const impact = [
  ["1000+", "Community supporters"],
  ["30+", "Community activities"],
  ["50+", "Children assisted"],
  ["50+", "Youth programs & trainings"],
];

function Index() {
  return (
    <main className="overflow-x-hidden bg-cream text-night">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/15 bg-night/80 backdrop-blur-xl">
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:flex sm:justify-between sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Elikia Afrika home">
            <img src={logoAsset.url} alt="Elikia Afrika" width={52} height={52} className="size-12 shrink-0 rounded-md object-cover" />
            <div className="min-w-0 leading-none">
              <span className="block truncate font-display text-lg font-semibold text-cream">Elikia Afrika</span>
              <span className="mt-1.5 block truncate text-[10px] uppercase tracking-[0.22em] text-cyan">Goma · North Kivu</span>
            </div>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-cream/75 lg:flex" aria-label="Main navigation">
            <a href="#mission" className="transition-colors hover:text-cyan">Who we are</a>
            <a href="#action" className="transition-colors hover:text-cyan">What we do</a>
            <a href="#context" className="transition-colors hover:text-cyan">The context</a>
            <a href="#impact" className="transition-colors hover:text-cyan">Impact</a>
            <a href="#field" className="transition-colors hover:text-cyan">Field notes</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href="#contact" className="hidden rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-cream sm:inline-flex">Donate</a>
            <details className="relative lg:hidden">
              <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-cream/20 text-cream" aria-label="Open navigation"><Menu size={19} /></summary>
              <nav className="absolute right-0 top-12 w-56 rounded-lg border border-cream/15 bg-night p-3 text-sm text-cream shadow-2xl">
                {[['Who we are','#mission'],['What we do','#action'],['The context','#context'],['Impact','#impact'],['Field notes','#field'],['Donate','#contact']].map(([label, href]) => <a key={href} href={href} className="block rounded-md px-3 py-2.5 hover:bg-cream/10">{label}</a>)}
              </nav>
            </details>
          </div>
        </div>
      </header>

      <section id="top" className="relative isolate min-h-[92svh] overflow-hidden">
        <img src={heroAsset.url} alt="The green hills and farms surrounding Goma in North Kivu" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-night/55" />
        <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-36 sm:px-8 md:pb-24">
          <p className="rise w-fit rounded-full border border-cream/20 bg-cream/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan backdrop-blur-md">Field report · Goma, North Kivu</p>
          <h1 className="rise mt-7 max-w-[14ch] text-balance font-display text-[clamp(3rem,7vw,6.8rem)] font-extrabold leading-[0.94] text-cream [animation-delay:80ms]">Building communities that stand for peace and dignity.</h1>
          <p className="rise mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-cream/80 [animation-delay:160ms] md:text-xl">We equip children, youth and women with education, protection from violence and mental health support—building sustainable peace from within the community.</p>
          <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
            <a href="#action" className="inline-flex items-center gap-2 rounded-full bg-cyan px-7 py-3.5 font-semibold text-night transition-colors hover:bg-cream">Explore our work <ArrowRight size={17} /></a>
            <a href="#mission" className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-7 py-3.5 font-semibold text-cream backdrop-blur-md transition-colors hover:bg-cream/20">Our mission <ArrowDown size={17} /></a>
          </div>
        </div>
      </section>

      <section id="mission" className="scroll-mt-20 bg-night text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
          <article className="rounded-lg border border-cream/15 bg-cream/8 p-8 backdrop-blur-xl md:p-10 lg:col-span-5">
            <p className="eyebrow text-cyan">Who we are</p>
            <h2 className="mt-5 text-balance font-display text-4xl font-bold leading-tight md:text-5xl">We do not act from above. We act from Goma.</h2>
            <p className="mt-6 leading-relaxed text-cream/70">Elikia Afrika is a dynamic, community-based organization rooted in Goma, DRC, working with children, youth and women. Every activity begins with local voices and the realities of daily life.</p>
          </article>
          <div className="lg:col-span-7 lg:pt-3">
            <p className="max-w-3xl text-pretty text-2xl leading-snug text-cream/90 md:text-[2rem]">Peace in the east is carried every day by elders, women, young people and local leaders who choose dialogue over division.</p>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-8">
              {values.map(([title, text], index) => <div key={title} className={`border-t pt-4 ${index === 1 || index === 4 ? 'border-cyan/50' : index === 3 ? 'border-bordeaux' : 'border-cream/20'}`}><h3 className="font-display font-semibold text-cream">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-cream/60">{text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="action" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div><p className="eyebrow text-bordeaux">What we do</p><h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">Four fronts. One shared future.</h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-night/60">Community-led responses that make protection, healing and peace part of everyday life.</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-night/10 bg-night/10 sm:grid-cols-2 lg:grid-cols-4">
            {actions.map((item) => <article key={item.number} className="bg-background p-7"><span className="font-display text-2xl font-bold text-cyan">{item.number}</span><h3 className="mt-8 font-display text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-night/65">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="context" className="scroll-mt-20 bg-cream pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 border-y-4 border-bordeaux py-12 md:py-16 lg:grid-cols-12">
            <div className="lg:col-span-7"><p className="eyebrow text-bordeaux">The reality in eastern DR Congo</p><h2 className="mt-4 max-w-2xl text-balance font-display text-4xl font-bold leading-tight md:text-5xl">Conflict has reshaped daily life for generations.</h2><div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-night/70"><p>Women, children and youth live with fear, displacement and limited access to essential services. Trauma, loss and uncertainty affect families across generations, while violence and exploitation leave lasting scars.</p><p>Schools have been destroyed, education disrupted and trust eroded. Misinformation deepens fear and division. Elikia Afrika responds with safe spaces, honest dialogue, psychosocial care and community-led action.</p></div></div>
            <img src={contextAsset.url} alt="A woman community leader in Goma" loading="lazy" width={1024} height={768} className="h-80 w-full rounded-lg object-cover lg:col-span-5" />
          </div>
        </div>
      </section>

      <section id="impact" className="scroll-mt-20 bg-night text-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"><div><p className="eyebrow text-cyan">Elikia's impact</p><h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Hope, counted in people.</h2></div><p className="max-w-md text-sm leading-relaxed text-cream/60">Children, young people, women and people with disabilities guide everything we do.</p></div>
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-cream/15 bg-cream/15 lg:grid-cols-4">
            {impact.map(([number, label]) => <div key={label} className="bg-night p-6 sm:p-8"><p className="font-display text-4xl font-extrabold text-cyan sm:text-6xl">{number}</p><p className="mt-3 text-sm text-cream/70 sm:text-base">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="field" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <p className="eyebrow text-bordeaux">From the field</p><h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Life, leadership and resilience in Goma.</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <img src={classroomAsset.url} alt="Children learning together in a classroom" loading="lazy" width={1024} height={768} className="col-span-2 aspect-[16/10] w-full rounded-lg object-cover md:col-span-7" />
            <img src={dialogueAsset.url} alt="Young people taking part in a peace dialogue" loading="lazy" width={1024} height={1024} className="col-span-2 aspect-[16/10] w-full rounded-lg object-cover md:col-span-5" />
            <img src={careAsset.url} alt="A community health worker listening during a support session" loading="lazy" width={1024} height={1024} className="aspect-square w-full rounded-lg object-cover md:col-span-4" />
            <img src={womenAsset.url} alt="A women's community group meeting outdoors" loading="lazy" width={1024} height={1024} className="aspect-square w-full rounded-lg object-cover md:col-span-4" />
            <img src={volunteersAsset.url} alt="Volunteers distributing school supplies to children" loading="lazy" width={1024} height={1024} className="col-span-2 aspect-[2/1] w-full rounded-lg object-cover md:col-span-4 md:aspect-square" />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-bordeaux text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7"><p className="eyebrow text-cyan">Stand with Goma</p><h2 className="mt-4 text-balance font-display text-4xl font-bold md:text-6xl">Help a community turn hope into action.</h2><p className="mt-5 max-w-2xl leading-relaxed text-cream/75">Walk alongside children, women and young peacebuilders as they rebuild trust, protect one another and create stronger communities.</p></div>
          <div className="rounded-lg border border-cream/20 bg-cream/10 p-7 backdrop-blur-xl lg:col-span-5"><h3 className="font-display text-2xl font-semibold">Stay close to the work.</h3><p className="mt-3 text-sm leading-relaxed text-cream/65">Receive field updates and stories from Elikia Afrika.</p><form className="mt-6 flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}><label htmlFor="email" className="sr-only">Email address</label><input id="email" type="email" required placeholder="Your email address" className="rounded-full border border-cream/20 bg-cream/10 px-5 py-3.5 text-cream outline-none placeholder:text-cream/45 focus:border-cyan" /><button type="submit" className="rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-cream">Subscribe to the newsletter</button></form><a href="https://elikiafrika.org/contact/" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 font-semibold text-cream transition-colors hover:bg-cream/10">Contact us <ArrowRight size={17} /></a></div>
        </div>
      </section>

      <footer className="bg-night text-cream/65">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12"><div className="md:col-span-6"><img src={logoAsset.url} alt="Elikia Afrika" width={64} height={64} className="size-16 rounded-md object-cover" /><p className="mt-5 max-w-md text-sm leading-relaxed">A community-based organization rooted in Goma, working for protection, social cohesion and dignity in eastern DR Congo.</p></div><div className="md:col-span-3"><p className="eyebrow text-cyan">Explore</p><div className="mt-4 grid gap-2 text-sm"><a href="#mission" className="hover:text-cyan">Who we are</a><a href="#action" className="hover:text-cyan">What we do</a><a href="#impact" className="hover:text-cyan">Our impact</a></div></div><div className="md:col-span-3"><p className="eyebrow text-cyan">Based in</p><p className="mt-4 text-sm">Goma, North Kivu<br />Democratic Republic of the Congo</p></div></div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row"><span>© 2026 Elikia Afrika. All rights reserved.</span><span>Peace · Protection · Dignity</span></div>
        </div>
      </footer>
    </main>
  );
}