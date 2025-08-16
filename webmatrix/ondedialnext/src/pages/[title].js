import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";

// Lazy-load StaticPages component
const StaticPagesDynamic = dynamic(
  () => import("@/components/staticPages/StaticPages"),
  { ssr: false }
);

// Simple in-memory cache
let staticPageCache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

// Function to convert title into slug format
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export async function getServerSideProps({ params }) {
  const pageSlug = params?.title;
  if (!pageSlug || typeof pageSlug !== "string") return { notFound: true };

  // Return cached page if exists
  const now = Date.now();
  if (
    staticPageCache[pageSlug] &&
    now - staticPageCache[pageSlug].timestamp < CACHE_TTL
  ) {
    return { props: { pageData: staticPageCache[pageSlug].data } };
  }

  try {
    const res = await fetch("https://backend.onedialusa.com/api/pages");
    const json = await res.json();

    if (!json?.pages) return { notFound: true };

    const matched = json.pages.find((page) => slugify(page.title) === pageSlug);
    if (!matched) return { notFound: true };

    // Save in cache
    staticPageCache[pageSlug] = { timestamp: now, data: matched };

    return { props: { pageData: matched } };
  } catch (err) {
    console.error("Error fetching pages:", err);
    return { notFound: true };
  }
}

const PageByTitle = ({ pageData }) => {
  if (!pageData) return <p>Page not found</p>;

  const pageUrl = `https://onedialusa.com/${slugify(pageData?.title || "")}`;

  return (
    <>
      <NextSeo
        title={pageData?.metaTitle || pageData?.title || "Default Title"}
        description={
          pageData?.metaDescription ||
          pageData?.content?.slice(0, 160) ||
          "Default description"
        }
        openGraph={{
          title: pageData?.metaTitle || pageData?.title || "Default Title",
          description:
            pageData?.metaDescription ||
            pageData?.content?.slice(0, 160) ||
            "Default description",
          url: pageUrl,
          type: "article",
          article: {
            publishedTime: pageData?.createdAt || new Date().toISOString(),
            modifiedTime: pageData?.updatedAt || new Date().toISOString(),
          },
        }}
      />

      <StaticPagesDynamic
        title={pageData?.title || "Untitled Page"}
        content={pageData?.content || ""}
      />
    </>
  );
};

export default memo(PageByTitle);
