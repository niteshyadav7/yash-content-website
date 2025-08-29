import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
import axios from "axios";
import { useCanonical } from "@/libs/useCanonical";

// Lazy-load ListingLanding to reduce SSR JS blocking
const ListingLandingDynamic = dynamic(
  () => import("@/components/listingsLanding/ListingLanding"),
  { ssr: false }
);

// Simple in-memory cache for listings
let listingCache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

const ListingPage = ({ listing, slug }) => {
  const canonical = useCanonical();

  if (!listing) {
    return <div className="mt-14 text-center">No data found.</div>;
  }

  // ✅ Prepare safe SEO values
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

  if (listingCache[slug] && now - listingCache[slug].timestamp < CACHE_TTL) {
    return { props: { listing: listingCache[slug].data, slug } };
  }

  try {
    const res = await axios.get(
      `https://backend.onedialusa.com/api/listings/${slug}`
    );
    const listing = res.data?.listing || null;

    if (listing) {
      listingCache[slug] = { timestamp: now, data: listing };
    }

    return { props: { listing, slug } };
  } catch (error) {
    console.error("Error fetching listing:", error.message);
    return { props: { listing: null, slug } };
  }
}

export default memo(ListingPage);
