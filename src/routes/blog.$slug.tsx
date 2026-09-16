import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Facebook, Linkedin, Link2, Share2, Twitter, X } from "lucide-react";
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

      <div className="mt-12 border-t border-night/10 pt-8">
        <p className="eyebrow text-bordeaux">Share this article</p>
        <ShareBar title={post.title} url={`/blog/${post.slug}`} />
      </div>

      <Link to="/get-involved" className="mt-10 inline-flex rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-night hover:text-cream">Get involved</Link>
    </div></section>
  </main></SiteShell>;
}

function ShareBar({ title, url }: { title: string; url: string }) {
  const [origin, setOrigin] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const fullUrl = origin ? `${origin}${url}` : url;
  const enc = encodeURIComponent(fullUrl);
  const encTitle = encodeURIComponent(title);

  const links = [
    { label: "Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${enc}` },
    { label: "X", icon: X, href: `https://twitter.com/intent/tweet?url=${enc}&text=${encTitle}` },
    { label: "WhatsApp", icon: Share2, href: `https://wa.me/?text=${encTitle}%20${enc}` },
    { label: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      {links.map(({ label, icon: Icon, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${label}`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-night/15 text-night/70 transition-colors hover:border-cyan hover:bg-cyan hover:text-night"
        >
          <Icon size={18} />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label="Copy link"
        className="inline-flex h-11 items-center gap-2 rounded-full border border-night/15 px-4 text-sm font-semibold text-night/70 transition-colors hover:border-cyan hover:bg-cyan hover:text-night"
      >
        <Link2 size={18} /> {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
