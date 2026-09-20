import { useEffect, useState } from "react";
import { BlogIndexPage } from "./routes/blog.index";
import { ArticlePage, ArticleNotFound } from "./routes/blog.$slug";
import { ContactPage } from "./routes/contact";
import { GetInvolvedPage } from "./routes/get-involved";
import { HomePage } from "./routes/index";
import { WhatWeDoPage } from "./routes/what-we-do";
import { WhoWeArePage } from "./routes/who-we-are";
import { getBlogPost, listBlogPosts, type BlogPost } from "./lib/blog";

function currentPath() {
  const hashPath = window.location.hash.slice(1);
  const path = hashPath || window.location.pathname;
  return path.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [path, setPath] = useState(currentPath);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [article, setArticle] = useState<BlogPost | null>(null);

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
    if (path.startsWith("/blog/") && path !== "/blog") {
      void getBlogPost(decodeURIComponent(path.slice("/blog/".length))).then(setArticle);
    } else {
      setArticle(null);
    }
  }, [path]);

  useEffect(() => {
    document.title = path === "/" ? "Elikia Afrika | Peace and Dignity in Eastern DRC" : "Elikia Afrika";
  }, [path]);

  if (path === "/") return <HomePage />;
  if (path === "/who-we-are") return <WhoWeArePage />;
  if (path === "/what-we-do") return <WhatWeDoPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/get-involved") return <GetInvolvedPage />;
  if (path === "/blog") return <BlogIndexPage posts={posts} />;
  if (path.startsWith("/blog/")) return article ? <ArticlePage post={article} /> : <ArticleNotFound />;
  return <ArticleNotFound />;
}