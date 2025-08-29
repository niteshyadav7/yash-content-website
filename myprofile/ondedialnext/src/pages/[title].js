import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

const StaticPagesDynamic = dynamic(
  () => import("@/components/staticPages/StaticPages"),
  { ssr: false }
);

let staticPageCache = {};
const CACHE_TTL = 30 * 60 * 1000;

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export async function getServerSideProps({ params }) {
  const pageSlug = params?.title;
  if (!pageSlug || typeof pageSlug !== "string") return { notFound: true };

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
  // ✅ Call hook at the top level
  const canonical = useCanonical();

  if (!pageData) return <p>Page not found</p>;

  return (
    <>
      <NextSeo
        title={pageData?.metaTitle || pageData?.title || "Default Title"}
        description={
          pageData?.metaDescription ||
          pageData?.content?.slice(0, 160) ||
          "Default description"
        }
        canonical={canonical}
        openGraph={{
          title: pageData?.metaTitle || pageData?.title || "Default Title",
          description:
            pageData?.metaDescription ||
            pageData?.content?.slice(0, 160) ||
            "Default description",
          url: canonical,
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
