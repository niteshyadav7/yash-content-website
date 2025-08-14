import React, { memo } from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
import axios from "axios";

// Lazy-load ListingLanding to reduce SSR JS blocking
const ListingLandingDynamic = dynamic(
  () => import("@/components/listingsLanding/ListingLanding"),
  { ssr: false }
);

// Simple in-memory cache for listings
let listingCache = {};
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

const ListingPage = ({ listing, slug }) => {
  if (!listing) {
    return <div className="mt-14 text-center">No data found.</div>;
  }

  return (
    <>
      <NextSeo
        title={slug || "Business Listing"}
        description={listing?.description?.slice(0, 160) || "View this business listing."}
        canonical={`https://onedialusa.com/listings/${slug}`}
        openGraph={{
          url: `https://onedialusa.com/listings/${slug}`,
          title: listing?.title || "Business Listing",
          description: listing?.description?.slice(0, 160),
          images: [
            {
              url: `https://backend.onedialusa.com/assets/img/listing/${listing?.feature_image}`,
              width: 800,
              height: 600,
              alt: listing?.title,
            },
          ],
          site_name: "OneDialUSA",
        }}
      />

      <ListingLandingDynamic
        data={listing}
        baseURL="https://backend.onedialusa.com/assets/img/listing/"
        slug={slug}
      />
    </>
  );
};

export async function getServerSideProps(context) {
  const { slug } = context.params;

  // Return cached listing if exists
  const now = Date.now();
  if (listingCache[slug] && now - listingCache[slug].timestamp < CACHE_TTL) {
    return { props: { listing: listingCache[slug].data, slug } };
  }

  try {
    const res = await axios.get(
      `https://backend.onedialusa.com/api/listings/${slug}`
    );
    const listing = res.data?.listing || null;

    // Save in cache
    if (listing) {
      listingCache[slug] = { timestamp: now, data: listing };
    }

    return {
      props: {
        listing,
        slug,
      },
    };
  } catch (error) {
    console.error("Error fetching listing:", error.message);
    return {
      props: {
        listing: null,
        slug,
      },
    };
  }
}

export default memo(ListingPage);
