import { assetUrl } from "../lib/asset-url";
import { Link } from "react-router-dom";
import { SiteShell } from "../components/site-shell";
import { assetUrl } from "../lib/asset-url";
import type { BlogPost } from "../lib/blog";
import heroAsset from "../assets/elikia-volunteers.jpg.asset.json";

/*
  head: () => ({ meta: [
    { title: "Blog | Elikia Afrika" },
    { name: "description", content: "Stories, field updates and reflections from Elikia Afrika on peace, leadership and dignity in eastern DR Congo." },
    { property: "og:title", content: "Blog | Elikia Afrika" },
    { property: "og:description", content: "Stories and field updates from Elikia Afrika in Goma, North Kivu." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: () => listBlogPosts(),
  component: BlogIndex,
*/

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function BlogIndexPage({ posts }: { posts: BlogPost[] }) {

  return <SiteShell><main className="pt-20">
    <section className="relative isolate min-h-[52svh] overflow-hidden">
      <img src={assetUrl(heroAsset.url)} alt="Elikia Afrika volunteers gathered in Goma" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-night/65" />
      <div className="relative mx-auto flex min-h-[52svh] max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 md:pb-20">
        <p className="eyebrow text-cyan">Blog</p>
        <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-none text-cream">Stories from the field.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">News, reflections and updates from our teams and the communities we walk beside.</p>
      </div>
    </section>

    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      {posts.length === 0 ? (
        <p className="text-lg text-night/65">No articles are available right now. Please check back soon.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col overflow-hidden rounded-lg border border-night/10 bg-background">
              {post.image && <img src={assetUrl(post.image)} alt={post.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
              <div className="flex flex-1 flex-col p-6">
                <time dateTime={post.date} className="eyebrow text-bordeaux">{formatDate(post.date)}</time>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-snug">{post.title}</h2>
                <p className="mt-3 line-clamp-4 leading-relaxed text-night/65">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="mt-6 w-fit rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-bordeaux">
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div></section>
  </main></SiteShell>;
}
