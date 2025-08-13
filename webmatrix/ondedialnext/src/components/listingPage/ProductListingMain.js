import ProductListing from "./ProductListing";

const ProductListingMain = ({ cityId, listings }) => {
  return (
    <>
      <ProductListing listings={listings} cityId={cityId} />
    </>
  );
};

export default ProductListingMain;
