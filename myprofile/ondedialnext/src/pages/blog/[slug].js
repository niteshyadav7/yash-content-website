import React, { memo } from "react";
import { NextSeo } from "next-seo";
import dynamic from "next/dynamic";
import { useCanonical } from "@/libs/useCanonical";

// Lazy-load BlogLanding component
const BlogLandingDynamic = dynamic(
  () => import("@/components/blogs/BlogLanding"),
  { ssr: false }
);

// Simple in-memory cache for blogs
let blogCache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

const BlogLandingPage = ({ slug, blogData, error }) => {
  const canonical = useCanonical(); // ✅ use helper

  const details = blogData?.details;

  const metaTitle = details?.title || "Blog | One Dial USA";
  const metaDescription =
    details?.meta_description ||
    "Read the latest articles on business, technology, and success stories from One Dial USA.";
  const ogImage = "https://onedialusa.com/logo.png";

  return (
    <>
      <NextSeo
        title={metaTitle}
        description={metaDescription}
        canonical={canonical} // use helper canonical here
        openGraph={{
          type: "article",
          url: canonical,
          title: metaTitle,
          description: metaDescription,
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: "One Dial USA Blog",
            },
          ],
        }}
        twitter={{
          handle: "@onedialusa",
          site: "@onedialusa",
          cardType: "summary_large_image",
        }}
      />

      <h1 style={{ display: "none" }}>{metaTitle}</h1>

      {error ? (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <h2>Oops! Something went wrong</h2>
          <p>
            We&apos;re having trouble loading the blog. Please try again later.
          </p>
        </div>
      ) : blogData ? (
        <BlogLandingDynamic blogData={blogData} slug={slug} />
      ) : (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <h2>Blog Not Found</h2>
          <p>This blog does not exist or has been removed.</p>
        </div>
      )}
    </>
  );
};

export async function getServerSideProps(context) {
  const rawSlug = context.params?.slug;
  if (!rawSlug || Array.isArray(rawSlug)) return { notFound: true };

  const slug = decodeURIComponent(rawSlug);

  // Return cached blog if available
  const now = Date.now();
  if (blogCache[slug] && now - blogCache[slug].timestamp < CACHE_TTL) {
    return { props: { slug, blogData: blogCache[slug].data } };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const res = await fetch(`https://backend.onedialusa.com/api/blog/${slug}`, {
      signal: controller.signal,
      headers: { "User-Agent": "OneDialBot", Accept: "application/json" },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return res.status === 404
        ? { notFound: true }
        : { props: { slug, blogData: null, error: true } };
    }

    const json = await res.json();
    const rawData = json?.data;
    if (!rawData?.details) return { notFound: true };

    const sanitizedRecentBlogs = (rawData.recent_blogs || []).map(
      ({ content, ...rest }) => rest
    );

    const blogData = {
      details: rawData.details,
      recent_blogs: sanitizedRecentBlogs,
      categories: rawData.categories,
    };

    // Save in cache
    blogCache[slug] = { timestamp: now, data: blogData };

    return { props: { slug, blogData } };
  } catch (error) {
    clearTimeout(timeout);
    return { props: { slug, blogData: null, error: true } };
  }
}

export default memo(BlogLandingPage);
