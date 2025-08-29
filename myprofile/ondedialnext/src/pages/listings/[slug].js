import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

// Lazy-load ListingLanding to reduce SSR JS blocking
const ListingLandingDynamic = dynamic(
  () => import("@/components/listingsLanding/ListingLanding"),
  { ssr: false }
);

// ✅ Simple in-memory cache (same pattern as ListingPages)
let cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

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

const ListingPage = ({ listing, slug }) => {
  const canonical = useCanonical();

  if (!listing) {
    return <div className="mt-14 text-center">No data found.</div>;
  }

  // ✅ SEO safe values
  const seoTitle = listing?.title?.trim() || "Business Listing | OneDialUSA";
  const seoDescription =
    listing?.description && listing.description.trim().length > 0
      ? listing.description.slice(0, 160)
      : "View this business listing on OneDialUSA.";

  return (
    <>
      <NextSeo
        title={seoTitle}
        description={seoDescription}
        canonical={canonical}
        openGraph={{
          url: canonical,
          title: seoTitle,
          description: seoDescription,
          images: listing?.feature_image
            ? [
                {
                  url: `https://backend.onedialusa.com/assets/img/listing/${listing.feature_image}`,
                  width: 800,
                  height: 600,
                  alt: listing?.title || "Business Listing",
                },
              ]
            : [],
          site_name: "OneDialUSA",
        }}
      />

      <main className="overflow-auto px-2 lg:px-20 mx-auto max-w-full">
        <ListingLandingDynamic
          data={listing}
          baseURL="https://backend.onedialusa.com/assets/img/listing/"
          slug={slug}
        />
      </main>
    </>
  );
};

export async function getServerSideProps(context) {
  const { slug } = context.params;
  const now = Date.now();

  // ✅ Serve from cache if fresh
  if (cache[slug] && now - cache[slug].timestamp < CACHE_TTL) {
    return { props: { slug, listing: cache[slug].data } };
  }

  try {
    // ✅ Fetch categories + listing in parallel
    const [categoriesData, listingData] = await Promise.all([
      fetchWithTimeout("https://backend.onedialusa.com/api/categories"),
      fetchWithTimeout(`https://backend.onedialusa.com/api/listings/${slug}`),
    ]);

    const categories = categoriesData?.categories ?? [];
    const listingRaw = listingData?.listing || null;

    let listing = null;
    if (listingRaw) {
      const category = categories.find((c) => c.id === listingRaw.category_id);
      const subcategory = category?.subcategories?.find(
        (s) => s.id === listingRaw.subcategory_id
      );

      // ✅ Attach names
      listing = {
        ...listingRaw,
        categoryName: category?.name || "",
        subcategoryName: subcategory?.name || "",
      };

      // ✅ Cache
      cache[slug] = { timestamp: now, data: listing };
    }

    return { props: { slug, listing } };
  } catch (error) {
    console.error("❌ Failed to fetch listing:", error.message);
    return { props: { slug, listing: null } };
  }
}

export default memo(ListingPage);
