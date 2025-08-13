import React from "react";
import axios from "axios";
import ProductListingMain from "@/components/listingPage/ProductListingMain";

const ListingPages = ({ cityId, listings }) => {
  return (
    <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-40 mx-auto max-w-full">
      <ProductListingMain cityId={cityId} listings={listings} />
    </main>
  );
};

export async function getServerSideProps() {
  try {
    const cityId = 6267;
    const res = await axios.get("https://backend.onedialusa.com/api/listings");
    console.log(res);

    const filteredListings = (res.data?.listings || []).filter(
      (item) => item.city_id === cityId
    );

    return {
      props: {
        cityId,
        listings: filteredListings,
      },
    };
  } catch (error) {
    console.error("❌ Failed to fetch listings:", error);
    return {
      props: {
        cityId: 6267,
        listings: [],
      },
    };
  }
}

export default ListingPages;
