import { z } from "zod";

const API = "https://elikiafrika.org/wp-json/wp/v2";
const REQUEST_TIMEOUT_MS = 10_000;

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

const wpPostSchema = z.object({
  id: z.number(),
  slug: z.string(),
  date: z.string(),
  title: z.object({ rendered: z.string() }),
  excerpt: z.object({ rendered: z.string() }),
  content: z.object({ rendered: z.string() }),
  _embedded: z.object({
    "wp:featuredmedia": z.array(z.object({
      source_url: z.string().optional(),
      alt_text: z.string().optional(),
    })).optional(),
  }).optional(),
});

const wpPostsSchema = z.array(wpPostSchema);
const wpCategorySchema = z.object({ id: z.number(), slug: z.string() });
const wpCategoriesSchema = z.array(wpCategorySchema);

type WpPost = z.infer<typeof wpPostSchema>;

async function fetchPosts(url: string): Promise<WpPost[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: { accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) return [];
    const payload: unknown = await response.json();
    const result = wpPostsSchema.safeParse(payload);
    return result.success ? result.data : [];
  } finally {
    clearTimeout(timeout);
  }
}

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

export async function listBlogPosts(): Promise<BlogPost[]> {
  try {
    return (await fetchPosts(`${API}/posts?per_page=20&_embed=1`)).map(toPost);
  } catch {
    return [];
  }
}

export async function listNewsletterPosts(): Promise<BlogPost[]> {
  try {
    const categoriesResponse = await fetch(`${API}/categories?slug=newsletters`, { headers: { accept: "application/json" } });
    if (!categoriesResponse.ok) return [];
    const categoriesPayload: unknown = await categoriesResponse.json();
    const categories = wpCategoriesSchema.safeParse(categoriesPayload);
    const categoryId = categories.success ? categories.data[0]?.id : undefined;
    if (!categoryId) return [];
    return (await fetchPosts(`${API}/posts?categories=${categoryId}&per_page=50&_embed=1`)).map(toPost);
  } catch {
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const posts = await fetchPosts(`${API}/posts?slug=${encodeURIComponent(slug.slice(0, 200))}&_embed=1`);
    return posts[0] ? toPost(posts[0]) : null;
  } catch {
    return null;
  }
}
