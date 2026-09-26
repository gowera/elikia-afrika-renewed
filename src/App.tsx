import { useEffect, useState } from "react";
import { BlogIndexPage } from "./routes/blog.index";
import { ArticlePage, ArticleNotFound } from "./routes/blog.$slug";
import { ContactPage } from "./routes/contact";
import { GetInvolvedPage } from "./routes/get-involved";
import { HomePage } from "./routes/index";
import { NewslettersPage } from "./routes/newsletters";
import { VolunteerPage } from "./routes/volunteer";
import { WhatWeDoPage } from "./routes/what-we-do";
import { WhoWeArePage } from "./routes/who-we-are";
import { getBlogPost, listBlogPosts, listNewsletterPdfs, listNewsletterPosts, type BlogPost, type NewsletterPdf } from "./lib/blog";

function currentPath() {
  const hashPath = window.location.hash.slice(1);
  const baseUrl = import.meta.env.BASE_URL;
  const basePath = baseUrl.startsWith("/") ? baseUrl.replace(/\/+$/, "") : "";
  const pathname = window.location.pathname;
  const appPath = basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
    ? pathname.slice(basePath.length) || "/"
    : pathname;
  const path = hashPath || appPath;
  return path.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [path, setPath] = useState(currentPath);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [article, setArticle] = useState<BlogPost | null>(null);
  const [newsletterPosts, setNewsletterPosts] = useState<BlogPost[]>([]);
  const [newsletterPdfs, setNewsletterPdfs] = useState<NewsletterPdf[]>([]);

  useEffect(() => {
    const handleNavigation = () => setPath(currentPath());
    window.addEventListener("hashchange", handleNavigation);
    window.addEventListener("popstate", handleNavigation);
    return () => {
      window.removeEventListener("hashchange", handleNavigation);
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  useEffect(() => {
    if (path === "/blog") void listBlogPosts().then(setPosts);
    if (path === "/newsletters") {
      void listNewsletterPosts().then(setNewsletterPosts);
      void listNewsletterPdfs().then(setNewsletterPdfs);
    }
    if (path.startsWith("/blog/") && path !== "/blog") {
      void getBlogPost(decodeURIComponent(path.slice("/blog/".length))).then(setArticle);
    } else {
      setArticle(null);
    }
  }, [path]);

  useEffect(() => {
    document.title = path === "/" ? "Elikia Afrika | Peace and Dignity in Eastern DRC" : path === "/newsletters" ? "Newsletters | Elikia Afrika" : path === "/volunteer" ? "Volunteer | Elikia Afrika" : "Elikia Afrika";
  }, [path]);

  if (path === "/") return <HomePage />;
  if (path === "/who-we-are") return <WhoWeArePage />;
  if (path === "/what-we-do") return <WhatWeDoPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/get-involved") return <GetInvolvedPage />;
  if (path === "/volunteer") return <VolunteerPage />;
  if (path === "/newsletters") return <NewslettersPage posts={newsletterPosts} pdfs={newsletterPdfs} />;
  if (path === "/blog") return <BlogIndexPage posts={posts} />;
  if (path.startsWith("/blog/")) return article ? <ArticlePage post={article} /> : <ArticleNotFound />;
  return <ArticleNotFound />;
}