import React from "react";
import ProductListingMain from "@/components/listingPage/ProductListingMain";

// Simple in-memory cache
let cache = {};
const CACHE_TTL = 60 * 30 * 1000; // 10 minutes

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

    // Only pick required fields
    const filteredListings = (data?.listings || [])
      .filter((item) => item.city_id === cityId)
      .map(({ slug, title, feature_image, address }) => ({
        slug,
        title,
        feature_image,
        address,
      }));

    // Save in cache
    cache.listings = { timestamp: now, data: filteredListings };

    return { props: { cityId, listings: filteredListings } };
  } catch (error) {
    console.error("❌ Failed to fetch listings:", error);
    return { props: { cityId, listings: [] } };
  }
}

const ListingPages = ({ cityId, listings }) => {
  return (
    // <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-36 mx-auto max-w-full">
    <ProductListingMain cityId={cityId} listings={listings} mt={"mt-20"} />
    // </main>
  );
};

export default ListingPages;
