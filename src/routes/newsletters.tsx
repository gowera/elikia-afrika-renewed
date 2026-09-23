import { Link } from "../lib/router";
import { SiteShell } from "../components/site-shell";
import type { BlogPost } from "../lib/blog";

export function NewslettersPage({ posts }: { posts: BlogPost[] }) {
  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <p className="eyebrow text-cyan">Newsletters</p>
      <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none">News from Elikia Afrika.</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Updates, stories and reflections from our work with communities in eastern DRC.</p>
    </div></section>
    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      {posts.length === 0 ? <p className="text-lg text-night/65">No newsletters are available right now. Please check back soon.</p> : <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <article key={post.id} className="flex flex-col rounded-lg border border-night/10 bg-background p-6"><time dateTime={post.date} className="eyebrow text-bordeaux">{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time><h2 className="mt-3 font-display text-2xl font-semibold leading-snug">{post.title}</h2><p className="mt-3 line-clamp-4 leading-relaxed text-night/65">{post.excerpt}</p><Link to={`/blog/${post.slug}`} className="mt-6 w-fit rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-bordeaux">Read newsletter</Link></article>)}</div>}
    </div></section>
  </main></SiteShell>;
}
