import { assetUrl } from "../lib/asset-url";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, HandHeart, HeartHandshake, Megaphone, Users } from "lucide-react";
import { SiteShell } from "../components/site-shell";
import heroAsset from "../assets/idp-classroom.asset.json";
import supportAsset from "../assets/elikia-women.jpg.asset.json";

/*
  head: () => ({ meta: [
    { title: "Get Involved | Elikia Afrika" },
    { name: "description", content: "Volunteer, partner, donate or amplify our voice: stand with children, youth and women building peace and dignity in eastern DR Congo." },
    { property: "og:title", content: "Get Involved | Elikia Afrika" },
    { property: "og:description", content: "Volunteer, partner, give or advocate with Elikia Afrika in Goma, North Kivu." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GetInvolvedPage,
*/

const ways = [
  { icon: Users, title: "Volunteer with us", text: "Join our teams in Goma or support remotely with training, mentorship, translation, design or research skills.", action: "Apply to volunteer", to: "/volunteer" },
  { icon: HeartHandshake, title: "Partner with us", text: "Schools, associations, companies and institutions can co-create programmes on leadership, peace and the environment.", action: "Contact the team", to: "/contact" },
  { icon: HandHeart, title: "Give", text: "Your gift funds school kits, psychosocial support, dialogue sessions and training for young leaders and women.", action: "Donate", to: "/get-involved#donate" },
  { icon: Megaphone, title: "Amplify our voice", text: "Share our stories, invite us to speak and help the realities of eastern DRC reach decision-makers.", action: "Contact the team", to: "/contact" },
];

const bankBlocks = [
  { title: "Beneficiary account", rows: [
    ["Account name", "BARUME MASTAKI ELIE"],
    ["Account number", "4021101471414"],
    ["Currency", "USD"],
  ] },
  { title: "Beneficiary's bank", rows: [
    ["Bank name", "EQUITY BANK RWANDA PLC"],
    ["SWIFT code", "EQBLRWRW"],
    ["Address", "KN4 Ave, Grand Pension Plaza, P.O. Box 494, Kigali, Rwanda"],
  ] },
  { title: "Intermediary bank", rows: [
    ["Bank name", "CITI BANK"],
    ["SWIFT code", "CITIUS33"],
    ["Address", "New York, USA"],
  ] },
];

const steps = [
  ["01", "Tell us who you are", "Write to us with your skills, your organisation or the cause that moves you."],
  ["02", "We shape the role together", "Our team proposes a way to contribute that matches your time and strengths."],
  ["03", "You join the work", "You are welcomed, briefed and connected with the community you will serve."],
];

export function GetInvolvedPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);
  return <SiteShell><main className="pt-20">
    <section className="relative isolate min-h-[62svh] overflow-hidden">
      <img src={assetUrl(heroAsset.url)} alt="Children in a classroom at a displacement site near Goma" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-night/65" />
      <div className="relative mx-auto flex min-h-[62svh] max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 md:pb-20">
        <p className="eyebrow text-cyan">Get involved</p>
        <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none text-cream">Hope needs hands.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Every skill, every hour and every gift helps a child, a young person or a woman in eastern DRC stand tall again.</p>
      </div>
    </section>

    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow text-bordeaux">Four ways to act</p>
      <h2 className="mt-4 max-w-[18ch] font-display text-4xl font-bold md:text-5xl">Choose the way that fits you.</h2>
      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-night/10 bg-night/10 md:grid-cols-2">
        {ways.map(({ icon: Icon, title, text, action, to }) => (
          <article key={title} className="bg-background p-7 md:p-9">
            <span className="grid size-12 place-items-center rounded-full bg-night text-cyan"><Icon size={22} /></span>
            <h3 className="mt-7 font-display text-2xl font-semibold">{title}</h3>
            <p className="mt-3 leading-relaxed text-night/65">{text}</p>
            <Link to={to} className="mt-6 inline-flex items-center gap-2 rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-bordeaux">{action}<ArrowRight size={16} /></Link>
          </article>
        ))}
      </div>
    </div></section>

    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow text-cyan">How it works</p>
      <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Three simple steps.</h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {steps.map(([number, title, text]) => (
          <article key={number} className="border-t border-cyan/40 pt-6">
            <span className="font-display text-2xl font-bold text-cyan">{number}</span>
            <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
            <p className="mt-3 leading-relaxed text-cream/70">{text}</p>
          </article>
        ))}
      </div>
    </div></section>

    <section id="donate" className="scroll-mt-24 bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow text-bordeaux">Donate by bank transfer</p>
      <h2 className="mt-4 max-w-[18ch] font-display text-4xl font-extrabold leading-tight text-night md:text-5xl">Support our work directly.</h2>
      <p className="mt-4 max-w-2xl text-night/70">International transfers in USD can be sent to the account below. Please email info@elikiafrika.org after your transfer so we can thank you and send a receipt.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {bankBlocks.map((block) => <div key={block.title} className="rounded-lg border border-night/10 bg-night/[0.03] p-6 shadow-sm md:p-8">
          <h3 className="font-display text-xl font-bold text-night">{block.title}</h3>
          <dl className="mt-5 grid gap-4">{block.rows.map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-bordeaux">{label}</dt><dd className="mt-1 break-words font-medium text-night select-all">{value}</dd></div>)}</dl>
        </div>)}
      </div>
    </div></section>
    <section className="bg-bordeaux text-cream"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <img src={assetUrl(supportAsset.url)} alt="Women supported by Elikia Afrika in North Kivu" loading="lazy" width={1024} height={768} className="h-full min-h-80 w-full rounded-lg object-cover lg:col-span-6" />
      <div className="lg:col-span-6 lg:pl-6">
        <p className="eyebrow text-cyan">Stand with us</p>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Write to us today.</h2>
        <p className="mt-5 leading-relaxed text-cream/75">Tell us how you would like to contribute and our team in Goma will come back to you personally.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-cream">Contact the team</Link>
          <a href="mailto:info@elikiafrika.org" className="rounded-full border border-cream/40 px-6 py-3.5 font-semibold text-cream transition-colors hover:bg-cream/10">info@elikiafrika.org</a>
        </div>
      </div>
    </div></section>
  </main></SiteShell>;
}
