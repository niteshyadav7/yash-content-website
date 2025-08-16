import React from "react";
import { NextSeo } from "next-seo";
import CategoryData from "@/components/category/CategoryData";

// Simple in-memory cache
const cache = {};
const CACHE_TTL = 2 * 60 * 1000; // 2 minutes (same as revalidate)

// Utility fetch with timeout
async function fetchWithTimeout(url, timeout = 8000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    clearTimeout(id);
    console.error("❌ API failed:", url, err.message);
    return null;
  }
}

const CategoryPage = ({ categories, listings }) => (
  <>
    <NextSeo
      title="Explore Categories - One Dial"
      description="Browse all business categories and subcategories on One Dial to find local services, products, and listings that suit your needs."
      canonical="https://onedialusa.com/category"
      openGraph={{
        type: "website",
        url: "https://onedialusa.com/category",
        title: "Explore Categories - One Dial",
        description:
          "Browse all business categories and subcategories on One Dial to find local services, products, and listings that suit your needs.",
        images: [
          {
            url: "https://onedialusa.com/img/og-categories.jpg",
            width: 800,
            height: 600,
            alt: "Explore Categories",
          },
        ],
        site_name: "One Dial",
      }}
      twitter={{
        handle: "@onedialusa",
        site: "@onedialusa",
        cardType: "summary_large_image",
      }}
    />
    <CategoryData categories={categories} listings={listings} />
  </>
);

export async function getStaticProps() {
  const now = Date.now();

  // ✅ Use cached data if fresh
  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return { props: cache.data, revalidate: 120 };
  }

  try {
    const [categoriesData, listingsData] = await Promise.all([
      fetchWithTimeout("https://backend.onedialusa.com/api/categories"),
      fetchWithTimeout("https://backend.onedialusa.com/api/listings"),
    ]);

    const categories = (categoriesData?.categories ?? []).map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      subcategories: (cat.subcategories ?? []).map((sub) => ({
        id: sub.id,
        name: sub.name,
        slug: sub.slug,
      })),
    }));

    const listings = (listingsData?.listings ?? []).map((list) => ({
      id: list.id,
      category_id: list.category_id,
      subcategory_id: list.subcategory_id,
      category_name: list.category_name,
    }));

    const props = { categories, listings };

    // ✅ Save in cache
    cache.data = props;
    cache.timestamp = now;

    return { props, revalidate: 120 };
  } catch (error) {
    console.error("❌ Error in getStaticProps:", error.message || error);
    return { props: { categories: [], listings: [] }, revalidate: 120 };
  }
}

export default CategoryPage;
