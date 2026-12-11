import { assetUrl } from "../lib/asset-url";
import { Link } from "react-router-dom";
import { SiteShell } from "../components/site-shell";
import founderAsset from "../assets/elie-mastaki.jpg.asset.json";

/*
  head: () => ({ meta: [
    { title: "About the Founder | Elikia Afrika" },
    { name: "description", content: "The story of Elie Mastaki, a Congolese social leader and peacebuilder from Goma who founded Elikia Afrika to turn experience into service." },
    { property: "og:title", content: "About the Founder | Elikia Afrika" },
    { property: "og:description", content: "Who is Elie Mastaki? A story that became a source of strength, resilience and hope in eastern DR Congo." },
    { property: "og:type", content: "profile" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutTheFounderPage,
*/

const witnessed = [
  "I saw children leaving school.",
  "I saw young people losing direction.",
  "I saw families affected by conflict and communities divided by fear and mistrust.",
  "I also saw something else: the strength of people who continued to hope despite everything around them.",
];

export function AboutTheFounderPage() {
  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow text-cyan">About the founder</p>
        <h1 className="mt-5 max-w-[13ch] text-balance font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none">Who is Elie Mastaki?</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">A story that became a source of strength. If you want to understand who I am today, you need to know where my story began.</p>
        <p className="mt-8 border-l-2 border-cyan/50 pl-5 font-display text-xl font-semibold text-cyan sm:text-2xl">“You may not be able to choose where your story begins. But you can choose what you build from it.”</p>
      </div>
      <figure className="lg:col-span-5">
        <img src={assetUrl(founderAsset.url)} alt="Elie Mastaki, founder of Elikia Afrika, standing outdoors among tropical foliage" width={900} height={1600} className="mx-auto aspect-[3/4] w-full max-w-sm rounded-lg border border-cyan/25 object-cover object-center shadow-2xl" />
        <figcaption className="mt-4 text-center text-sm text-cream/50">Elie Mastaki — founder of Elikia Afrika</figcaption>
      </figure>
    </div></section>

    <section className="bg-cream"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5"><p className="eyebrow text-bordeaux">Who I am</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">A Congolese social leader from Goma.</h2></div>
      <div className="space-y-5 text-lg leading-relaxed text-night/70 lg:col-span-7">
        <p>I am Elie Mastaki, a Congolese social leader, peacebuilder and social change advocate from Goma, eastern Democratic Republic of the Congo.</p>
        <p>My story began long before I was born. It began in a community where tradition deeply shaped people’s lives and where individual choices could sometimes give way to the expectations of family and custom.</p>
      </div>
    </div></section>

    <section className="bg-night text-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-cyan">Chapter one</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">It began before I was born.</h2>
        <p className="mt-5 leading-relaxed text-cream/60">The history of my family is the ground my story stands on.</p>
      </div>
      <div className="space-y-5 leading-relaxed text-cream/75 lg:col-span-7">
        <p>My mother, Jeannette M. Mayange, was about fifteen years old when she was married into a royal family of the Bahande clan, connected to the Buhavu chiefdom.</p>
        <p>She entered a household where other women were already present. Polygamy was part of the social reality of that time. At the center of this family was a man — a prince — whose age and authority commanded respect and silence. Six children were born from this union. One survived only a few days.</p>
        <p className="border-l-2 border-cyan/40 pl-5 font-display text-xl font-semibold text-cyan">Then came 1985.</p>
        <p>Illness gradually took hold, and the prince was eventually declared dead. His death changed the life of the entire family. The widows, the children, the land, the responsibilities and the traditions all had to be reorganized.</p>
        <p>The elders were consulted. After reviewing the traditional rules, they decided that Zamu Mastaki Oswald, the eldest son, would become the heir. Under that tradition, inheritance also came with family responsibilities toward the widows of the deceased.</p>
        <p>As a result, my mother became the wife of the man who had previously been her stepson. Six more children were born from this new union. I was one of them.</p>
      </div>
    </div></section>

    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow text-bordeaux">Chapter two</p>
      <h2 className="mt-4 max-w-[20ch] font-display text-4xl font-bold md:text-5xl">The story I grew up with.</h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed text-night/70 lg:col-span-7">
          <p>Growing up with this history was not always easy. From an early age, I learned that some stories are difficult to explain. I experienced the weight of other people’s perceptions, judgments, stereotypes and misunderstandings.</p>
          <p>But when I look back, one person stands at the heart of this story: my mother. She moved forward with dignity. She endured difficult circumstances without always being able to explain them. And without perhaps realizing it, she taught me one of the most important lessons of my life: resilience is sometimes simply the courage to keep moving forward.</p>
          <p>That is the environment in which I grew up. It left me with questions about identity, family, tradition, injustice and the circumstances that shape our lives.</p>
        </div>
        <blockquote className="self-start border-t-2 border-bordeaux pt-8 lg:col-span-5">
          <p className="font-display text-2xl font-semibold leading-snug text-bordeaux md:text-3xl">We do not choose where or under what circumstances we are born. But we can choose what we do with the life we are given.</p>
          <footer className="mt-5 text-sm uppercase tracking-[0.2em] text-night/45">The lesson that shaped me</footer>
        </blockquote>
      </div>
    </div></section>

    <section className="bg-bordeaux text-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow text-cyan">Chapter three</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">When my story met the reality around me.</h2>
        <p className="mt-5 leading-relaxed text-cream/70">As I grew older, my personal questions began to meet another reality — the reality of eastern DRC.</p>
      </div>
      <div className="lg:col-span-7">
        <ul className="grid gap-4 text-lg leading-relaxed text-cream/85">
          {witnessed.map((line) => <li key={line} className="border-l-2 border-cyan/45 pl-5">{line}</li>)}
        </ul>
        <p className="mt-8 font-display text-xl font-semibold text-cyan">I could not remain a spectator.</p>
        <p className="mt-4 leading-relaxed text-cream/70">My questions gradually became a sense of responsibility. And that responsibility became a commitment to work with others for change.</p>
      </div>
    </div></section>

    <section className="bg-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-bordeaux">Chapter four</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">Turning experience into action.</h2>
        <p className="mt-5 leading-relaxed text-night/60">This journey eventually led to Elikia Afrika.</p>
      </div>
      <div className="space-y-5 text-lg leading-relaxed text-night/70 lg:col-span-7">
        <p>For me, Elikia Afrika is more than an organization. It is an expression of a belief that communities affected by conflict are not defined only by what they have suffered. They also have knowledge, courage, creativity and the ability to rebuild.</p>
        <p>Through my work with young people, women and communities, I seek to create spaces where people can learn, speak, rebuild trust, develop their independence and imagine a different future.</p>
        <p>I believe young people should not be seen only as victims of conflict. They can be leaders of peace. They can tell their own stories. They can challenge misinformation. They can create solutions. And they can help rebuild their communities.</p>
        <p className="font-semibold text-night">This belief is at the heart of my work.</p>
      </div>
    </div></section>

    <section className="bg-night text-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow text-cyan">Chapter five</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">A new perspective.</h2>
      </div>
      <div className="space-y-5 leading-relaxed text-cream/75 lg:col-span-7">
        <p>My journey later took me to India, where I had the opportunity to deepen my understanding of leadership and social entrepreneurship — and where I founded Elikia Afrika “Hope”.</p>
        <p>But perhaps more importantly, that experience changed the way I looked at my own story. I began to understand that the things I once saw only as difficult parts of my past could also give me a deeper understanding of resilience, identity, leadership and the people I serve.</p>
        <p>I no longer see my story simply as something that happened to me. I see it as something I can use. Something I can learn from. Something I can transform into service to others.</p>
      </div>
    </div></section>

    <section className="bg-cream"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow text-bordeaux">Chapter six</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">What my story means to me today.</h2>
      </div>
      <div className="space-y-5 text-lg leading-relaxed text-night/70 lg:col-span-7">
        <p>Today, I carry my story differently. I do not claim that my past was easy. I do not believe that pain automatically makes us stronger. But I believe we can choose what we do with what life gives us.</p>
        <p>I did not choose my origins. I did not choose the circumstances into which I was born. But I can choose the direction of my life. I can choose to turn experience into understanding. Pain into purpose. And a personal journey into something that can serve others.</p>
        <p>My story does not define me — it gives me a reason to keep moving forward.</p>
        <p className="font-semibold text-night">And if there is one thing I would like you to take from my story, it is this:</p>
      </div>
    </div></section>

    <section className="bg-night text-cream"><div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 md:py-28">
      <p className="eyebrow text-cyan">What you can build</p>
      <p className="mx-auto mt-6 max-w-3xl text-balance font-display text-[clamp(1.9rem,4.5vw,3.25rem)] font-bold leading-tight">You may not be able to choose where your story begins. But you can choose what you build from it.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link to="/get-involved" className="rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-cream">Get involved</Link>
        <a href="mailto:info@elikiafrika.org" className="rounded-full border border-cream/40 px-6 py-3.5 font-semibold text-cream transition-colors hover:bg-cream/10">Write to Elie</a>
      </div>
    </div></section>
  </main></SiteShell>;
}
