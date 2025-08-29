// pages/category.js
import React from "react";
import { NextSeo } from "next-seo";
import CategoryData from "@/components/category/CategoryData";
import { useCanonical } from "@/libs/useCanonical";

// ✅ In-memory cache with dedupe
const cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 60 minutes
let inflight = null;

// ✅ Fast fetch with timeout
async function fetchWithTimeout(url, timeout = 15000) {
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

// ✅ Add retry wrapper
async function fetchWithRetry(url, retries = 3, timeout = 15000) {
  for (let i = 0; i < retries; i++) {
    const data = await fetchWithTimeout(url, timeout);
    if (data) return data;
    console.warn(`⚠️ Retry ${i + 1}/${retries} for ${url}`);
  }
  return null;
}

const CategoryPage = ({ categories }) => {
  const canonicalUrl = useCanonical("/category"); // ✅ automatic canonical

  return (
    <>
      <NextSeo
        title="Explore Categories - One Dial"
        description="Browse all business categories and subcategories on One Dial to find local services, products, and listings that suit your needs."
        canonical={canonicalUrl}
        openGraph={{
          type: "website",
          url: canonicalUrl,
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
      <CategoryData categories={categories} />
    </>
  );
};

export async function getStaticProps() {
  const now = Date.now();

  // ✅ Use cache if fresh
  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return { props: cache.data, revalidate: 300 };
  }

  // ✅ Prevent duplicate calls
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      // Fetch with retry + longer timeout
      const [categoriesData, listingsData] = await Promise.all([
        fetchWithRetry("https://backend.onedialusa.com/api/categories"),
        fetchWithRetry(
          "https://backend.onedialusa.com/api/listings?fields=id,category_id,subcategory_id,city_id,name"
        ),
      ]);

      // Graceful fallback
      if (!categoriesData) {
        console.warn("⚠️ No categories data received");
        return { props: { categories: [] }, revalidate: 300 };
      }

      const listings = (listingsData?.listings ?? []).filter(
        (l) => l.city_id === 6267
      );

      const allowedCategoryIds = new Set(listings.map((l) => l.category_id));
      const allowedSubcategoryIds = new Set(
        listings.map((l) => l.subcategory_id)
      );

      const categories = (categoriesData?.categories ?? [])
        .filter((cat) => allowedCategoryIds.has(cat.id))
        .map((cat) => {
          const subcategories = (cat.subcategories ?? [])
            .filter((sub) => allowedSubcategoryIds.has(sub.id))
            .map((sub) => ({
              id: sub.id,
              name: sub.name,
              slug: sub.slug,
              listings: listings
                .filter((l) => l.subcategory_id === sub.id)
                .slice(0, 10),
            }));

          return {
            id: cat.id,
            name: cat.name,
            slug: cat.slug,
            subcategories,
            listings: listings
              .filter((l) => l.category_id === cat.id && !l.subcategory_id)
              .slice(0, 10),
          };
        });

      const props = { categories };

      // ✅ Cache
      cache.data = props;
      cache.timestamp = Date.now();

      return { props, revalidate: 300 };
    } catch (error) {
      console.error("❌ Error in getStaticProps:", error.message || error);
      return { props: { categories: [] }, revalidate: 300 };
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}

export default CategoryPage;
