import StaticPages from "@/components/staticPages/StaticPages";
import React from "react";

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
  return (
    <>
      {/* <head>
        <title>{pageData.meta_title || pageData.title} | One Dial</title>
        <meta
          name="description"
          content={pageData.meta_description || `About ${pageData.title}`}
        />
        <meta name="keywords" content={pageData.title} />
      </head> */}
      <StaticPages title={pageData.title} content={pageData.content} />
    </>
  );
}
