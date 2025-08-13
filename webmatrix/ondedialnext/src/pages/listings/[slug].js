// pages/listings/[slug].js
import ListingLanding from "@/components/listingsLanding/ListingLanding";
import axios from "axios";
import { NextSeo } from "next-seo";

export default function ListingPage({ listing, slug }) {
  if (!listing) {
    return <div className="mt-14 text-center">No data found.</div>;
  }

  return (
    <>
      <NextSeo
        title={slug || "Business Listing"}
        description={
          listing?.description?.slice(0, 160) || "View this business listing."
        }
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

      <ListingLanding
        data={listing}
        baseURL="https://backend.onedialusa.com/assets/img/listing/"
        slug={slug}
      />
    </>
  );
}

export async function getServerSideProps(context) {
  const { slug } = context.params;

  try {
    const res = await axios.get(
      `https://backend.onedialusa.com/api/listings/${slug}`
    );
    const listing = res.data?.listing || null;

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
