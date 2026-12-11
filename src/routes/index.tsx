import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { assetUrl } from "../lib/asset-url";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "../components/site-shell";
import contextAsset from "../assets/idp-camp.asset.json";
import classroomAsset from "../assets/idp-classroom.asset.json";
import healthAsset from "../assets/health-centre.asset.json";
import fieldsAsset from "../assets/kibumba-fields.asset.json";

const heroSlides = [
  { src: assetUrl("/assets/ELIE-COUNTRY-17-04-2025-1-1024x771.jpg"), alt: "Goma and the surrounding hills" },
  { src: assetUrl("/assets/ELIE-COUNTRY-17-04-2025-16-1024x771.jpg"), alt: "A street in Goma" },
  { src: assetUrl("/assets/ELIE-PROJECT_05-17-04-2025-2-scaled.jpg"), alt: "Elikia Afrika team members in Goma" },
] as const;

/*
  head: () => ({
    meta: [
      { title: "Elikia Afrika | Peace and Dignity in Eastern DRC" },
      { name: "description", content: "Elikia Afrika equips children, youth and women with education, protection and mental health support in the Democratic Republic of the Congo." },
      { property: "og:title", content: "Elikia Afrika | Peace and Dignity in Eastern DRC" },
      { property: "og:description", content: "Community-led education, protection, mental health support and peacebuilding rooted in Goma, DRC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
*/

const impact = [["1000+", "Community supporters"], ["30+", "Community activities"], ["50+", "Children assisted"], ["50+", "Youth programs & trainings"]];

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <SiteShell>
      <main className="overflow-x-hidden">
        <section className="relative isolate min-h-[92svh] overflow-hidden">
          <div className="absolute inset-0" aria-label="Elikia Afrika field images" aria-live="polite">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                width={2560}
                height={1920}
                className={`hero-slide absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-night/60" />
          <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-16 md:pb-24">
            <h1 className="rise mt-4 max-w-[14ch] text-balance font-display text-[clamp(2rem,9vw,6.8rem)] font-extrabold leading-[1.02] text-cream sm:leading-[0.96] [animation-delay:80ms]">Building communities that stand for peace and dignity.</h1>
            <p className="rise mt-5 max-w-2xl text-pretty text-base leading-relaxed text-cream/85 [animation-delay:160ms] sm:text-lg md:text-xl">Our work equips children, youth and women with access to education, protection from violence and mental health support, fostering sustainable development in the Democratic Republic of the Congo.</p>
            <Link to="/what-we-do" className="rise mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-night transition-colors hover:bg-cream sm:mt-9 sm:px-7 sm:py-3.5 sm:text-base [animation-delay:240ms]">Know more <ArrowRight size={17} /></Link>
          </div>
          <div className="absolute bottom-7 right-5 z-10 flex gap-2 sm:right-8" aria-label="Choose hero image">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show image ${index + 1}`}
                aria-current={index === activeSlide}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all ${index === activeSlide ? "w-9 bg-cyan" : "w-2.5 bg-cream/70 hover:bg-cream"}`}
              />
            ))}
          </div>
        </section>

        <section className="bg-night text-cream">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5"><p className="eyebrow text-cyan">Who we are</p><h2 className="mt-5 text-balance font-display text-4xl font-bold leading-tight md:text-5xl">A community-based organization rooted in Goma.</h2><p className="mt-6 leading-relaxed text-cream/70">Elikia Afrika is a dynamic, grassroots organization working with children, youth, women, leaders and communities affected by conflict.</p><Link to="/who-we-are" className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan hover:text-cream">Know more about us <ArrowRight size={17} /></Link></div>
            <div className="grid gap-px overflow-hidden rounded-lg border border-cream/15 bg-cream/15 sm:grid-cols-2 lg:col-span-7">
              <article className="bg-night p-7"><p className="eyebrow text-cyan">Vision</p><p className="mt-4 text-lg leading-relaxed">We see DRC being transformed through ethical leadership that inspires the world and functions as a role for internal peacekeeping.</p></article>
              <article className="bg-night p-7"><p className="eyebrow text-cyan">Focus on</p><p className="mt-4 text-lg leading-relaxed">Responsibility, truth-telling, accountability and dignity, teaching young leaders the importance of fairness and justice.</p></article>
              <article className="bg-night p-7 sm:col-span-2"><p className="eyebrow text-cyan">Mission</p><p className="mt-4 leading-relaxed text-cream/75">We protect and strengthen conflict-affected communities through inclusive dialogue, peace education, psychosocial well-being, prevention of gender-based violence, environmental protection and locally led initiatives.</p></article>
            </div>
          </div>
        </section>

        <section className="bg-cream">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
            <div className="grid items-start gap-10 lg:grid-cols-12"><div className="lg:col-span-5"><p className="eyebrow text-bordeaux">What we do</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">Locally driven action, rooted in dignity.</h2></div><div className="space-y-5 leading-relaxed text-night/70 lg:col-span-7"><p>Elikia Afrika works alongside conflict-affected communities to strengthen protection, social cohesion and resilience. We train youth and community peace ambassadors in leadership, civic responsibility, negotiation and non-violent conflict resolution.</p><p>We bring elders, women, youth and local leaders together to address grievances, support reconciliation and rebuild trust. With women and children at the center, we support peace education, mental health, psychosocial well-being and the prevention of gender-based violence through safe spaces and peer-led initiatives.</p><p>Community ambassadors lead education, dialogue and environmental protection activities that embed peace and resilience into everyday life.</p><Link to="/what-we-do" className="inline-flex items-center gap-2 font-semibold text-bordeaux hover:text-night">Read more <ArrowRight size={17} /></Link></div></div>
            <div className="mt-14 grid gap-4 md:grid-cols-3"><img src={assetUrl(classroomAsset.url)} alt="Children learning in a temporary classroom in North Kivu" loading="lazy" width={1000} height={750} className="aspect-[4/3] w-full rounded-lg object-cover" /><img src={assetUrl(healthAsset.url)} alt="Health centre serving a conflict-affected community" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" /><img src={assetUrl(fieldsAsset.url)} alt="Cultivated fields and homes in Kibumba" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" /></div>
          </div>
        </section>

        <section className="bg-bordeaux text-cream">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-7"><p className="eyebrow text-cyan">Problem in eastern DR Congo</p><h2 className="mt-4 text-balance font-display text-4xl font-bold md:text-5xl">Decades of conflict have shaped daily life.</h2><div className="mt-6 space-y-4 leading-relaxed text-cream/75"><p>Women, children and youth live with fear, displacement and limited access to essential services. Generations cope with trauma, loss and uncertainty, while women are particularly vulnerable to violence and exploitation.</p><p>Conflict has destroyed schools, disrupted education, eroded trust and stalled local development. Misinformation spreads fear and division, making it harder for communities to rebuild.</p><p>We restore hope through safe dialogue, youth and women peacebuilders, trauma support, protection and action that lays the foundations for sustainable peace.</p></div></div>
            <img src={assetUrl(contextAsset.url)} alt="Displaced families living near the hills of North Kivu" loading="lazy" width={1000} height={750} className="h-[30rem] w-full rounded-lg object-cover lg:col-span-5" />
          </div>
        </section>

        <section className="bg-night text-cream">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28"><p className="eyebrow text-cyan">Elikia's impact</p><div className="mt-4 grid gap-8 lg:grid-cols-2"><h2 className="font-display text-4xl font-bold md:text-5xl">Hope, measured in lives and communities.</h2><div className="space-y-4 leading-relaxed text-cream/65"><p>Young people, women and people with disabilities from all walks of life guide everything we do. They show us where society needs support, and we respond by walking alongside them.</p><p>In Goma, we support children in school, mentor young leaders, empower women and assist people with disabilities so everyone can regain hope, overcome challenges and flourish.</p></div></div><div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-cream/15 bg-cream/15 lg:grid-cols-4">{impact.map(([number, label]) => <div key={label} className="bg-night p-6 sm:p-8"><p className="font-display text-4xl font-extrabold text-cyan sm:text-6xl">{number}</p><p className="mt-3 text-sm text-cream/70 sm:text-base">{label}</p></div>)}</div></div>
        </section>

        <section className="bg-cream"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:py-24"><div><p className="eyebrow text-bordeaux">Stand with Goma</p><h2 className="mt-4 max-w-2xl text-balance font-display text-4xl font-bold md:text-5xl">Help communities turn hope into action.</h2></div><Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-night px-7 py-3.5 font-semibold text-cream hover:bg-bordeaux">Get in touch <ArrowRight size={17} /></Link></div></section>
      </main>
    </SiteShell>
  );
}
