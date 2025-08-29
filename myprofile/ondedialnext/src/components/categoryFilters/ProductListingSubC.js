import Question from "../Question";
import ProductListingCS from "./ProductListingCS";

const ProductListingSubC = ({ cityId, listings, slug, mainCategory }) => {
  return (
    <div className="">
      <ProductListingCS
        listings={listings}
        cityId={cityId}
        categoryName={slug}
        mainCategory={mainCategory}
      />
      <Question />
    </div>
  );
};

export default ProductListingSubC;
