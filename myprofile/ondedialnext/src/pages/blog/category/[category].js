import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

// Lazy-load FilterBlog
const FilterBlogDynamic = dynamic(
  () => import("@/components/blogs/FilterBlog"),
  {
    ssr: false,
  }
);

// Simple in-memory cache
let categoryBlogCache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

// Retry logic for fetch
const fetchWithRetry = async (url, retries = 2, delay = 1000) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "OneDialBot", Accept: "application/json" },
      });

      if (res.ok) return res;

      const retryStatus = [429, 500, 502, 503, 504];
      if (retryStatus.includes(res.status)) {
        const backoff = delay * 2 ** attempt;
        await new Promise((r) => setTimeout(r, backoff));
      } else {
        throw new Error(`Request failed with status ${res.status}`);
      }
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise((r) => setTimeout(r, delay * 2 ** attempt));
    }
  }
  throw new Error("Exhausted retries");
};

export const getServerSideProps = async (context) => {
  const categoryParam = context.params?.category;
  const queryPage = context.query?.page;

  if (!categoryParam || typeof categoryParam !== "string")
    return { notFound: true };

  const decodedCategory = decodeURIComponent(categoryParam);
  const encodedCategory = encodeURIComponent(decodedCategory);
  const currentPage = Number(queryPage) || 1;

  // Cache key
  const cacheKey = `${decodedCategory}-page-${currentPage}`;
  const now = Date.now();
  if (
    categoryBlogCache[cacheKey] &&
    now - categoryBlogCache[cacheKey].timestamp < CACHE_TTL
  ) {
    return { props: categoryBlogCache[cacheKey].data };
  }

  const apiUrl = `https://backend.onedialusa.com/api/blogs?category=${encodedCategory}&page=${currentPage}`;

  try {
    const res = await fetchWithRetry(apiUrl);
    const data = await res.json();

    if (!data?.blogs?.blogs?.data || !Array.isArray(data.blogs.blogs.data))
      return { notFound: true };

    const blogPage = data.blogs.blogs;

    const blogsByPage = { [currentPage]: blogPage.data };
    const totalPages = blogPage.last_page || 1;
    const latestBlog = blogPage.data[0] || null;

    // Pagination buttons
    const paginationButtons = [];
    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) paginationButtons.push(i);
    } else {
      paginationButtons.push(1);
      if (currentPage > 3) paginationButtons.push("...");
      const start = Math.max(currentPage - 1, 2);
      const end = Math.min(currentPage + 1, totalPages - 1);
      for (let i = start; i <= end; i++) paginationButtons.push(i);
      if (currentPage < totalPages - 2) paginationButtons.push("...");
      paginationButtons.push(totalPages);
    }

    const propsData = {
      category: decodedCategory,
      currentPage,
      totalPages,
      latestBlog,
      blogsByPage,
      paginationButtons,
    };

    // Save to cache
    categoryBlogCache[cacheKey] = { timestamp: now, data: propsData };

    return { props: propsData };
  } catch (err) {
    console.error("Failed to fetch blog data:", err);
    return { notFound: true };
  }
};

const FilterBlogPage = (props) => {
  const { category } = props;

  // ✅ Use helper for canonical
  const canonical = useCanonical();

  return (
    <>
      <NextSeo
        title={`${category} Blog: Insights, Tips & Guides | OneDial USA`}
        description={`Explore blog posts in ${category}`}
        canonical={canonical} // Use canonical helper here
      />
      <FilterBlogDynamic {...props} />
    </>
  );
};

export default memo(FilterBlogPage);
