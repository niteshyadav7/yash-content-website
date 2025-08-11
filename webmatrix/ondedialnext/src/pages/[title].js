import StaticPages from "@/components/staticPages/StaticPages";
import { NextSeo } from "next-seo";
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
      {console.log(pageData)}
      <NextSeo title={pageData} description="A short description goes here." />
      <StaticPages title={pageData.title} content={pageData.content} />
    </>
  );
}
