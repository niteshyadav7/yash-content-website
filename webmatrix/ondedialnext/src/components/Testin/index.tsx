import { GetServerSideProps } from "next";
import { NextSeo } from "next-seo";
import React from "react";
import ProductListing from "@/ProductListing/ProductListing";
import defaultData from "@/json/product.json";
import { getCachedData, updateCache } from "@/lib/cache";

interface ListingPageProps {
  listings: any[];
}

const stripDescription = (item: any) => {
  const { description, ...rest } = item;
  return rest;
};

const stripDescriptionFromArray = (items: any[]) => {
  return items.map(stripDescription);
};

let lastBackgroundFetch = 0;
const BACKGROUND_FETCH_COOLDOWN = 60 * 1000;

const refetchListingsInBackground = async () => {
  const now = Date.now();
  if (now - lastBackgroundFetch < BACKGROUND_FETCH_COOLDOWN) return;
  lastBackgroundFetch = now;
  try {
    await updateCache();
    console.log("✅ Background cache refresh succeeded");
  } catch (err) {
    console.warn("⚠️ Background cache refresh failed", err);
  }
};

const ListingPage = ({ listings }: ListingPageProps) => {
  return (
    <>
      <NextSeo
        title="One Dial - Product Listings"
        description="Browse our product listings on One Dial, your trusted platform for local business and service providers."
        canonical="https://onedialusa.com/listings"
        openGraph={{
          url: "https://onedialusa.com/listings",
          title: "One Dial - Product Listings",
          description:
            "Browse our product listings on One Dial, your trusted platform for local business and service providers.",
          images: [
            {
              url: "https://onedialusa.com/default-og-image.jpg",
              width: 1200,
              height: 630,
              alt: "One Dial Product Listings",
            },
          ],
          siteName: "One Dial USA",
        }}
        twitter={{
          handle: "@onedialusa",
          site: "@onedialusa",
          cardType: "summary_large_image",
        }}
      />
      <ProductListing listings={listings} />
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const cachedData = await getCachedData();
    if (!cachedData.listings || cachedData.listings.length === 0) {
      try {
        const res = await fetch("https://backend.onedialusa.com/api/listings");

        if (res.status === 429) {
          console.warn(
            "⚠️ Rate limited (429) — serving fallback, retrying later"
          );
          refetchListingsInBackground();
          return {
            props: {
              listings:
                cachedData.listings && cachedData.listings.length
                  ? cachedData.listings.map(stripDescription)
                  : stripDescriptionFromArray(defaultData),
            },
          };
        }

        if (!res.ok) throw new Error(`❌ Bad response: ${res.status}`);

        const data = await res.json();

        const listings = (data?.listings || [])
          .filter((item: any) =>
            [
              "title",
              "address",
              "phone",
              "category_name",
              "zip",
              "employee_count",
            ].some((key) => item[key])
          )
          .map(stripDescription);

        if (listings.length) {
          cachedData.listings = listings;
        }
        return {
          props: {
            listings: listings.length
              ? listings
              : stripDescriptionFromArray(defaultData),
          },
        };
      } catch (error) {
        console.error("❌ Initial fetch failed:", error);

        refetchListingsInBackground();
        return {
          props: {
            listings: stripDescriptionFromArray(defaultData),
          },
        };
      }
    }
    return {
      props: {
        listings: cachedData.listings.map(stripDescription),
      },
    };
  } catch (error) {
    console.error("❌ Failed to get cached data:", error);
    refetchListingsInBackground();

    return {
      props: {
        listings: stripDescriptionFromArray(defaultData),
      },
    };
  }
};

export default ListingPage;
