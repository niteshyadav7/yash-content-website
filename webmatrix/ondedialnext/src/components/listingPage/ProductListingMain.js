import useFetch from "@/hooks/useFetch";
import ProductListing from "./ProductListing";

const ProductListingMain = ({ cityId, listings }) => {
  return (
    <div className="">
      <ProductListing listings={listings} cityId={cityId} />
    </div>
  );
};

export default ProductListingMain;
