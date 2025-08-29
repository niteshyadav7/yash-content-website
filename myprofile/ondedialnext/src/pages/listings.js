import React from "react";
import ProductListingMain from "@/components/listingPage/ProductListingMain";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

// Simple in-memory cache
let cache = {};
const CACHE_TTL = 60 * 30 * 1000; // 30 minutes

// ✅ Utility: fast fetch with timeout
async function fetchWithTimeout(url, timeout = 20000) {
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

export async function getServerSideProps() {
  const cityId = 6267;
  const now = Date.now();

  // ✅ Serve from cache if fresh
  if (cache.listings && now - cache.timestamp < CACHE_TTL) {
    return { props: { cityId, listings: cache.listings } };
  }

  try {
    // Fetch categories and listings in parallel
    const [categoriesData, listingsData] = await Promise.all([
      fetchWithTimeout("https://backend.onedialusa.com/api/categories"),
      fetchWithTimeout("https://backend.onedialusa.com/api/listings"),
    ]);

    const categories = categoriesData?.categories ?? [];
    const listings = (listingsData?.listings ?? []).filter(
      (l) => l.city_id === cityId
    );

    // ✅ Attach direct names (category + subcategory) to each listing
    const listingsWithNames = listings.map((l) => {
      const category = categories.find((c) => c.id === l.category_id);
      const subcategory = category?.subcategories?.find(
        (s) => s.id === l.subcategory_id
      );

      return {
        slug: l.slug,
        title: l.title,
        feature_image: l.feature_image,
        address: l.address,
        categoryName: category?.name || "",
        subcategoryName: subcategory?.name || "",
      };
    });

    // ✅ Remove duplicates by slug
    const uniqueListings = Array.from(
      new Map(listingsWithNames.map((item) => [item.slug, item])).values()
    );

    // Cache result
    cache.listings = uniqueListings;
    cache.timestamp = now;

    return { props: { cityId, listings: uniqueListings } };
  } catch (error) {
    console.error("❌ Failed to fetch listings:", error);
    return { props: { cityId, listings: [] } };
  }
}

const ListingPages = ({ cityId, listings }) => {
  const canonicalUrl = useCanonical();

  return (
    <>
      <NextSeo
        title="Business Listings – One Dial"
        description="Browse verified business listings in your city. Discover addresses, services, and top businesses near you."
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: "Business Listings – One Dial",
          description:
            "Browse verified business listings in your city. Discover addresses, services, and top businesses near you.",
          site_name: "One Dial USA",
        }}
        twitter={{
          cardType: "summary_large_image",
          handle: "@onedialusa",
          site: "@onedialusa",
        }}
      />
      <main className="w-full max-w-[1440px] mx-auto px-2 sm:px-2.5 lg:px-5 xl:px-8">
        <ProductListingMain cityId={cityId} listings={listings} />
      </main>
    </>
  );
};

export default ListingPages;
