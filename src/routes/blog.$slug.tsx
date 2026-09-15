import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "../components/site-shell";
import { getBlogPost } from "../lib/blog.functions";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getBlogPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article unavailable | Elikia Afrika" }, { name: "robots", content: "noindex" }] };
    }
    const description = loaderData.excerpt.slice(0, 155);
    return { meta: [
      { title: `${loaderData.title} | Elikia Afrika` },
      { name: "description", content: description },
      { property: "og:title", content: loaderData.title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData.image
        ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }]
        : []),
    ] };
  },
  notFoundComponent: ArticleNotFound,
  component: ArticlePage,
});

function ArticleNotFound() {
  return <SiteShell><main className="pt-20"><section className="mx-auto max-w-3xl px-5 py-32 text-center sm:px-8">
    <h1 className="font-display text-4xl font-bold">Article not found</h1>
    <p className="mt-4 text-night/65">This article may have been moved or removed.</p>
    <Link to="/blog" className="mt-8 inline-flex rounded-full bg-night px-6 py-3 font-semibold text-cream hover:bg-bordeaux">Back to the blog</Link>
  </section></main></SiteShell>;
}

function ArticlePage() {
  const post = Route.useLoaderData();
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
      <Link to="/blog" className="eyebrow text-cyan hover:text-cream">← Blog</Link>
      <h1 className="mt-6 font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-tight">{post.title}</h1>
      <time dateTime={post.date} className="mt-5 block text-sm text-cream/60">{date}</time>
    </div></section>

    {post.image && <img src={post.image} alt={post.imageAlt} className="aspect-[21/9] w-full object-cover" />}

    <section className="bg-cream"><div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
      <div className="post-content space-y-5 text-lg leading-relaxed text-night/75" dangerouslySetInnerHTML={{ __html: post.content }} />
      <Link to="/get-involved" className="mt-12 inline-flex rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-night hover:text-cream">Get involved</Link>
    </div></section>
  </main></SiteShell>;
}
