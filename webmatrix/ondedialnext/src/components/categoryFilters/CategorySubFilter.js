import React from "react";
import CategoryFilterStatic from "./CategoryFilterStatic";

const CategorySubFilter = ({ slug, cityId, listings }) => {
  // console.log(listings);

  return (
    <>
      <CategoryFilterStatic slug={slug} cityId={cityId} listings={listings} />
    </>
  );
};

export default CategorySubFilter;
