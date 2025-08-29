import React from "react";
import ProductListingMain from "@/components/listingPage/ProductListingMain";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

// Simple in-memory cache
let cache = {};
const CACHE_TTL = 60 * 30 * 1000; // 30 minutes

export async function getServerSideProps() {
  const cityId = 6267;
  const now = Date.now();

  // Check cache
  if (cache.listings && now - cache.listings.timestamp < CACHE_TTL) {
    return { props: { cityId, listings: cache.listings.data } };
  }

  try {
    const res = await fetch("https://backend.onedialusa.com/api/listings", {
      headers: { Connection: "keep-alive" },
    });
    const data = await res.json();

    // Only pick required fields + filter city
    const filteredListings = (data?.listings || [])
      .filter((item) => item.city_id === cityId)
      .map(({ slug, title, feature_image, address }) => ({
        slug,
        title,
        feature_image,
        address,
      }));

    // ✅ Remove duplicates by slug
    const uniqueListings = Array.from(
      new Map(filteredListings.map((item) => [item.slug, item])).values()
    );

    // Save in cache
    cache.listings = { timestamp: now, data: uniqueListings };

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
