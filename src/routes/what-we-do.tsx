import { assetUrl } from "../lib/asset-url";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Earth, Landmark, MessageCircle, Mic2, ShieldCheck } from "lucide-react";
import { SiteShell } from "../components/site-shell";
import { assetUrl } from "../lib/asset-url";
import heroAsset from "../assets/kibumba-fields.asset.json";
import villageAsset from "../assets/nyiragongo-village.asset.json";
import familiesAsset from "../assets/displaced-families.asset.json";

/*
  head: () => ({ meta: [
    { title: "What We Do | Elikia Afrika" },
    { name: "description", content: "Explore Elikia Afrika's leadership, peacebuilding, environmental, civic education, entrepreneurship and communication programs." },
    { property: "og:title", content: "What We Do | Elikia Afrika" },
    { property: "og:description", content: "A connected program nurturing ethical leadership, peacebuilding, civic engagement and sustainable communities in eastern DRC." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WhatWeDoPage,
*/

const pillars = [
  { icon: Landmark, title: "Leadership & Governance", subtitle: "Ethical and Transformative Leadership in Africa", points: ["Explore principles of servant and transformative leadership.", "Understand governance systems and accountability.", "Build skills for ethical decision-making."] },
  { icon: ShieldCheck, title: "Peacebuilding & Conflict Transformation", subtitle: "Building Peaceful and Resilient Communities", points: ["Causes of conflict and social healing.", "Dialogue, mediation and negotiation.", "Gender and peacebuilding.", "Reconciliation and restorative justice."] },
  { icon: Earth, title: "Environment & Sustainability", subtitle: "Youth for a Green and Sustainable Africa", points: ["Promote environmental awareness and climate action.", "Encourage ecological responsibility in community development.", "Equip youth with practical environmental project skills."] },
  { icon: MessageCircle, title: "Civic Education & Democratic Participation", subtitle: "Active Citizenship and Governance Awareness", points: ["Build understanding of civic rights and duties.", "Promote democratic participation and accountability.", "Strengthen advocacy and citizen engagement skills."] },
  { icon: BriefcaseBusiness, title: "Entrepreneurship & Economic Empowerment", subtitle: "Social Entrepreneurship for Change", points: ["Encourage entrepreneurial thinking for social good.", "Equip youth with basic business and project management skills.", "Promote sustainable and inclusive economic solutions."] },
  { icon: Mic2, title: "Public Speaking & Communication", subtitle: "Voice for Change", points: ["Structure and delivery of speeches.", "Body language, tone and audience engagement.", "Digital well-being training.", "Overcome stage fear and use storytelling."] },
];

export function WhatWeDoPage() {
  return <SiteShell><main className="pt-20">
    <section className="relative isolate min-h-[70svh] overflow-hidden"><img src={assetUrl(heroAsset.url)} alt="Cultivated fields in Kibumba, North Kivu" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-night/55" /><div className="relative mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 md:pb-20"><p className="eyebrow text-cyan">What we do</p><h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none text-cream">Building a new generation of ethical leaders.</h1></div></section>

    <section className="bg-cream"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12"><div className="lg:col-span-5"><p className="eyebrow text-bordeaux">The program</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">Integrity, resilience and compassion in action.</h2></div><div className="space-y-5 text-lg leading-relaxed text-night/70 lg:col-span-7"><p>The program seeks to build a new generation of young leaders who will drive transformation with integrity, resilience and compassion.</p><p>Built around interconnected pillars, it nurtures leadership, civic engagement, peacebuilding, entrepreneurship and ethical values. Experiential learning, dialogue, reflection and community service prepare young people to rebuild their communities and lead Africa toward a more just and peaceful future.</p></div></div></section>

    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28"><p className="eyebrow text-cyan">Six connected pillars</p><div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-cream/15 bg-cream/15 md:grid-cols-2 lg:grid-cols-3">{pillars.map(({icon: Icon,title,subtitle,points},index) => <article key={title} className="bg-night p-7 md:p-8"><div className="flex items-center justify-between"><Icon className="text-cyan" size={28} /><span className="font-display text-xl text-cream/25">0{index+1}</span></div><h2 className="mt-8 font-display text-2xl font-semibold">{title}</h2><p className="mt-2 font-semibold text-cyan">{subtitle}</p><ul className="mt-5 space-y-2 text-sm leading-relaxed text-cream/65">{points.map(point => <li key={point} className="flex gap-2"><span className="text-cyan">—</span><span>{point}</span></li>)}</ul></article>)}</div></div></section>

    <section className="bg-cream"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12"><img src={assetUrl(villageAsset.url)} alt="A village built across volcanic ground in Nyiragongo" loading="lazy" width={1024} height={768} className="h-[30rem] w-full rounded-lg object-cover lg:col-span-6" /><div className="lg:col-span-6 lg:pl-6"><p className="eyebrow text-bordeaux">What we care for</p><h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Tomorrow is better than today.</h2><p className="mt-6 leading-relaxed text-night/70">The Elikia Afrika program is a roadmap to nurture young changemakers capable of rebuilding communities with peace, justice and integrity. It envisions an empowered generation leading Africa with ethics, wisdom, compassion and hope—Elikia, the Lingala word for hope.</p><div className="mt-8 border-l-4 border-cyan pl-5"><p className="font-display text-xl font-semibold">Explore the link between ethics, culture and community peace.</p><p className="mt-2 text-night/65">Promote ethical and moral values rooted in African traditions.</p></div></div></div></section>

    <section className="bg-bordeaux text-cream"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12"><div className="lg:col-span-6"><p className="eyebrow text-cyan">Dreams for the future</p><h2 className="mt-4 text-balance font-display text-4xl font-bold md:text-5xl">Cultural pride as a foundation for leadership.</h2><p className="mt-6 max-w-xl leading-relaxed text-cream/70">We encourage identity, storytelling and African traditions to help young leaders act with confidence, responsibility and care for their communities.</p><Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan px-7 py-3.5 font-semibold text-night hover:bg-cream">Work with us <ArrowRight size={17} /></Link></div><img src={assetUrl(familiesAsset.url)} alt="Displaced families walking with their belongings in the DRC" loading="lazy" width={440} height={290} className="aspect-[4/3] w-full rounded-lg object-cover lg:col-span-6" /></div></section>
  </main></SiteShell>;
}