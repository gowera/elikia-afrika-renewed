import { Link } from "react-router-dom";
import { SiteShell } from "../components/site-shell";
import { BookOpen, Download } from "lucide-react";
import type { BlogPost, NewsletterPdf } from "../lib/blog";

export function NewslettersPage({ posts, pdfs }: { posts: BlogPost[]; pdfs: NewsletterPdf[] }) {
  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <p className="eyebrow text-cyan">Newsletters</p>
      <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none">News from Elikia Afrika.</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Updates, stories and reflections from our work with communities in eastern DRC.</p>
    </div></section>
    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <div>
        <p className="eyebrow text-bordeaux">The library</p>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Newsletters in print</h2>
        {pdfs.length === 0 ? <p className="mt-5 text-lg text-night/65">No PDF newsletters are available right now. Please check back soon.</p> : <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{pdfs.map((pdf) => <article key={pdf.id} className="group flex flex-col overflow-hidden rounded-lg border border-night/10 bg-background shadow-sm transition-transform hover:-translate-y-1">
          <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-night px-7 py-8 text-center text-cream">
            <div className="absolute inset-y-0 left-0 w-3 bg-bordeaux" />
            <div className="absolute inset-5 border border-cyan/40" />
            <div className="relative grid gap-4"><BookOpen className="mx-auto text-cyan" size={38} strokeWidth={1.5} /><p className="eyebrow text-cyan">Elikia Afrika</p><h3 className="font-display text-xl font-semibold leading-tight">{pdf.title}</h3><p className="text-xs uppercase tracking-[0.18em] text-cream/55">PDF newsletter</p></div>
          </div>
          <div className="flex flex-1 flex-col p-5"><time dateTime={pdf.date} className="text-xs font-semibold uppercase tracking-[0.14em] text-bordeaux">{new Date(pdf.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time><h3 className="mt-2 line-clamp-3 font-display text-lg font-semibold leading-snug">{pdf.title}</h3><a href={pdf.url} download target="_blank" rel="noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-night px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-bordeaux"><Download size={16} />Download PDF</a></div>
        </article>)}</div>}
      </div>
      {posts.length > 0 && <div className="mt-24 border-t border-night/10 pt-16"><p className="eyebrow text-bordeaux">Latest updates</p><h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Stories from our work</h2><div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <article key={post.id} className="flex flex-col rounded-lg border border-night/10 bg-background p-6"><time dateTime={post.date} className="eyebrow text-bordeaux">{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time><h3 className="mt-3 font-display text-2xl font-semibold leading-snug">{post.title}</h3><p className="mt-3 line-clamp-4 leading-relaxed text-night/65">{post.excerpt}</p><Link to={`/blog/${post.slug}`} className="mt-6 w-fit rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-bordeaux">Read newsletter</Link></article>)}</div></div>}
    </div></section>
  </main></SiteShell>;
}
