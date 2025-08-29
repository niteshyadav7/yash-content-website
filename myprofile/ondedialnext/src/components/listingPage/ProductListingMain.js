import useFetch from "@/hooks/useFetch";
import ProductListing from "./ProductListing";
import Question from "../Question";
import Article from "../Article";
import BlogBySlug from "../helperBlog/BlogBySlug";

const ProductListingMain = ({ cityId, listings, categoryName }) => {
  return (
    <div className="">
      <ProductListing
        listings={listings}
        cityId={cityId}
        categoryName={categoryName}
      />
      <BlogBySlug slug={categoryName} />
      <Question />
    </div>
  );
};

export default ProductListingMain;
