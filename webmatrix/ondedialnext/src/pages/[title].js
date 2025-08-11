import StaticPages from "@/components/staticPages/StaticPages";
import React from "react";
import { NextSeo } from "next-seo";

// Function to convert title into slug format
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch("https://backend.onedialusa.com/api/pages");
    const json = await res.json();

    if (!json?.pages) {
      return { notFound: true };
    }

    const matched = json.pages.find(
      (page) => slugify(page.title) === params.title
    );

    if (!matched) {
      return { notFound: true };
    }

    return {
      props: {
        pageData: matched,
      },
    };
  } catch (err) {
    console.error("Error fetching pages:", err);
    return { notFound: true };
  }
}

export default function PageByTitle({ pageData }) {
  if (!pageData) {
    return <p>Page not found</p>;
  }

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
          url: `https://onedialusa.com/${slugify(pageData?.title || "")}`,
          type: "article",
          article: {
            publishedTime:
              pageData?.createdAt || new Date().toISOString(),
            modifiedTime:
              pageData?.updatedAt || new Date().toISOString(),
          },
        }}
      />
      <StaticPages
        title={pageData?.title || "Untitled Page"}
        content={pageData?.content || ""}
      />
    </>
  );
}
