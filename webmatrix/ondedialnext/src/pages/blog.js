import React, { memo } from "react";
import { NextSeo } from "next-seo";
import Head from "next/head";
import Blog from "@/components/blogs/Blog";

const MAX_RETRIES = 5;

async function safeFetchWithRetry(url, retries = MAX_RETRIES, delay = 1000) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "OneDialBot",
          Accept: "application/json",
        },
      });

      if (res.status === 429) {
        const retryAfter = parseInt(res.headers.get("Retry-After") || "1", 10);
        await new Promise((r) => setTimeout(r, retryAfter * 1000));
        continue;
      }

      if (!res.ok) {
        console.warn(`❌ Failed: ${url} [${res.status}]`);
        return null;
      }

      return await res.json();
    } catch (err) {
      console.error(`❌ Fetch error: ${url} - ${err.message}`);
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delay * (attempt + 1)));
      } else {
        return null;
      }
    }
  }
  return null;
}

function truncateToFiveLines(content = "") {
  return content.split(/\r?\n/).slice(0, 5).join("\n").trim();
}

export async function getServerSideProps(context) {
  const frontendPage = Number(context.query.page || 1);
  const backendStartPage = (frontendPage - 1) * 4 + 1;

  const blogPageUrls = Array.from(
    { length: 4 },
    (_, i) =>
      `https://backend.onedialusa.com/api/blogs?page=${backendStartPage + i}`
  );

  // Your new API to fetch
  const singleBlogUrl = `https://backend.onedialusa.com/api/blog/first-class-top-10-auto-glass-service-in-houston`;

  // Fetch all in parallel
  const [page1, page2, page3, page4, singleBlogRes] = await Promise.all([
    ...blogPageUrls.map((url) => safeFetchWithRetry(url)),
    safeFetchWithRetry(singleBlogUrl),
  ]);

  // Extract blog data
  const rawBlogs = [
    ...(page1?.blogs?.blogs?.data || []),
    ...(page2?.blogs?.blogs?.data || []),
    ...(page3?.blogs?.blogs?.data || []),
    ...(page4?.blogs?.blogs?.data || []),
  ];

  const blogs = rawBlogs.map((blog) => ({
    ...blog,
    content: truncateToFiveLines(blog.content),
  }));

  // Get categories from the single blog API
  const categories = singleBlogRes?.data?.categories;

  const totalBackendPages = page1?.blogs?.blogs?.last_page || 1;
  const totalFrontendPages = Math.ceil(totalBackendPages / 4);

  return {
    props: {
      blogs,
      totalPages: totalFrontendPages,
      currentPage: frontendPage,
      categories, // ✅ Pass categories to component
    },
  };
}

const BlogPage = ({ blogs, totalPages, currentPage, categories }) => {
  const canonicalURL = "https://onedialusa.com/blog";

  return (
    <>
      <NextSeo
        title="Latest Blogs - One Dial"
        description="Read the latest blogs on business, marketing, local services, and industry trends on One Dial."
        canonical={canonicalURL}
        openGraph={{
          title: "Latest Blogs - One Dial",
          description:
            "Read the latest blogs on business, marketing, local services, and industry trends on One Dial.",
          url: canonicalURL,
        }}
        twitter={{
          handle: "@onedialusa",
          site: "@onedialusa",
          cardType: "summary_large_image",
        }}
      />
      <Head>
        <meta
          name="keywords"
          content="blog, business blog, marketing tips, local services"
        />
        <meta name="robots" content="index, follow" />
      </Head>

      <MemoizedBlog
        blogs={blogs}
        totalPages={totalPages}
        currentPage={currentPage}
        categories={categories} // ✅ Passing categories to Blog component
      />
    </>
  );
};

const MemoizedBlog = memo(Blog);

export default BlogPage;
