import { createServerFn } from "@tanstack/react-start";

const API = "https://elikiafrika.org/wp-json/wp/v2";

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string | null;
  imageAlt: string;
};

type WpPost = {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }> };
};

function stripTags(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&hellip;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;|&#8221;/g, "\"")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function toPost(post: WpPost): BlogPost {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  return {
    id: post.id,
    slug: post.slug,
    date: post.date,
    title: stripTags(post.title.rendered),
    excerpt: stripTags(post.excerpt.rendered),
    content: post.content.rendered,
    image: media?.source_url ?? null,
    imageAlt: media?.alt_text || stripTags(post.title.rendered),
  };
}

export const listBlogPosts = createServerFn({ method: "GET" }).handler(async (): Promise<BlogPost[]> => {
  try {
    const response = await fetch(`${API}/posts?per_page=20&_embed=1`, { headers: { accept: "application/json" } });
    if (!response.ok) return [];
    const posts = (await response.json()) as WpPost[];
    return posts.map(toPost);
  } catch {
    return [];
  }
});

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => ({ slug: String(data.slug).slice(0, 200) }))
  .handler(async ({ data }): Promise<BlogPost | null> => {
    try {
      const response = await fetch(`${API}/posts?slug=${encodeURIComponent(data.slug)}&_embed=1`, {
        headers: { accept: "application/json" },
      });
      if (!response.ok) return null;
      const posts = (await response.json()) as WpPost[];
      return posts[0] ? toPost(posts[0]) : null;
    } catch {
      return null;
    }
  });
