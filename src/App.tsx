import { useEffect } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BlogIndexPage } from "./routes/blog.index";
import { ArticlePage, ArticleNotFound } from "./routes/blog.$slug";
import { ContactPage } from "./routes/contact";
import { GetInvolvedPage } from "./routes/get-involved";
import { HomePage } from "./routes/index";
import { GalleryPage } from "./routes/gallery";
import { NewslettersPage } from "./routes/newsletters";
import { VolunteerPage } from "./routes/volunteer";
import { WhatWeDoPage } from "./routes/what-we-do";
import { AboutTheFounderPage } from "./routes/about-the-founder";
import { WhoWeArePage } from "./routes/who-we-are";
import { getBlogPost, listBlogPosts, listNewsletterPdfs, listGalleryImages } from "./lib/blog";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function BlogIndexRoute() {
  const { data: posts = [] } = useQuery({
    queryKey: ["blog", "posts"],
    queryFn: listBlogPosts,
  });

  return <BlogIndexPage posts={posts} />;
}

function BlogArticleRoute() {
  const { slug = "" } = useParams();
  const { data: post } = useQuery({
    queryKey: ["blog", "post", slug],
    queryFn: () => getBlogPost(slug),
    enabled: Boolean(slug),
  });

  return post ? <ArticlePage post={post} /> : <ArticleNotFound />;
}

function NewslettersRoute() {
  const { data: pdfs = [], isLoading } = useQuery({
    queryKey: ["newsletters", "pdfs"],
    queryFn: listNewsletterPdfs,
  });

  return <NewslettersPage pdfs={pdfs} isLoading={isLoading} />;
}

function GalleryRoute() {
  const { data: images = [], isLoading } = useQuery({ queryKey: ["gallery"], queryFn: listGalleryImages });
  return <GalleryPage images={images} isLoading={isLoading} />;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const titles: Record<string, string> = {
    "/": "Elikia Afrika | Peace and Dignity in Eastern DRC",
    "/about-the-founder": "About the Founder | Elikia Afrika",
    "/blog": "Blog | Elikia Afrika",
    "/newsletters": "Newsletters | Elikia Afrika",
    "/volunteer": "Volunteer | Elikia Afrika",
    "/gallery": "Gallery | Elikia Afrika",
  };

  useEffect(() => {
    document.title = titles[pathname] ?? "Elikia Afrika";
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/who-we-are" element={<WhoWeArePage />} />
        <Route path="/about-the-founder" element={<AboutTheFounderPage />} />
        <Route path="/what-we-do" element={<WhatWeDoPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/volunteer" element={<VolunteerPage />} />
        <Route path="/newsletters" element={<NewslettersRoute />} />
        <Route path="/gallery" element={<GalleryRoute />} />
        <Route path="/blog" element={<BlogIndexRoute />} />
        <Route path="/blog/:slug" element={<BlogArticleRoute />} />
        <Route path="*" element={<ArticleNotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}