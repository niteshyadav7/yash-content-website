import useFetch from "@/hooks/useFetch";
// import ProductListing from "./ProductListing";
import Question from "../Question";
import ProductListingC from "./ProductListingC";

const ProductListingMainC = ({ cityId, listings, slug }) => {
  return (
    <div className="">
      <ProductListingC listings={listings} cityId={cityId} categoryName={slug} />
      <Question />
    </div>
  );
};

export default ProductListingMainC;
