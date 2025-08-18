import useFetch from "@/hooks/useFetch";
import ProductListing from "./ProductListing";

const ProductListingMain = ({ cityId, listings, mt, slug }) => {
  return (
    <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-36 mx-auto max-w-full ">
      <ProductListing listings={listings} cityId={cityId} mt={mt} slug={slug} />
    </main>
  );
};

export default ProductListingMain;
