// pages/listings/[slug].js
import React from "react";
import ProductListingMain from "@/components/listingPage/ProductListingMain";
import { fromSlug } from "@/utils";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

// Simple in-memory cache
let cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

export async function getServerSideProps(context) {
  const { slug } = context.params;
  const cityId = 6267;
  const categoryName = slug ? fromSlug(slug) : "";
  const now = Date.now();

  // ✅ Check cache
  if (cache[slug] && now - cache[slug].timestamp < CACHE_TTL) {
    return {
      props: {
        cityId,
        slug,
        categoryName,
        listings: cache[slug].data,
      },
    };
  }

  try {
    const res = await fetch("https://backend.onedialusa.com/api/listings", {
      headers: { Connection: "keep-alive" },
    });
    const data = await res.json();

    // ✅ Filter listings
    const filteredListings = (data?.listings || [])
      .filter((item) => item.city_id === cityId)
      .filter(
        (item) =>
          item.category_name?.toLowerCase() === categoryName.toLowerCase()
      )
      .map(({ slug, title, feature_image, address }) => ({
        slug,
        title,
        feature_image,
        address,
      }));

    // ✅ Cache
    cache[slug] = { timestamp: now, data: filteredListings };

    return {
      props: { cityId, slug, categoryName, listings: filteredListings },
    };
  } catch (error) {
    console.error("❌ Failed to fetch listings:", error);
    return { props: { cityId, slug, categoryName, listings: [] } };
  }
}

const ListingCategoryPage = ({ cityId, slug, categoryName, listings }) => {
  const canonicalUrl = useCanonical(); // ✅ automatic canonical

  return (
    <>
      {/* ✅ SEO */}
      <NextSeo
        title={`${categoryName} Listings - One Dial`}
        description={`Explore top ${categoryName} businesses in your city. Find addresses, services, and more.`}
        canonical={canonicalUrl} // ✅ automatic
        openGraph={{
          title: `${categoryName} Listings - One Dial`,
          description: `Explore top ${categoryName} businesses in your city.`,
          url: canonicalUrl, // ✅ automatic
        }}
      />

      <main className="overflow-auto px-2 sm:px-4 lg:px-[60px] mx-auto max-w-full">
        <ProductListingMain
          cityId={cityId}
          listings={listings}
          categoryName={categoryName}
        />
      </main>
    </>
  );
};

export default ListingCategoryPage;
