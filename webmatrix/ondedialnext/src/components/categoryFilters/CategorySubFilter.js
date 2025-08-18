import React from "react";
import CategoryFilterStatic from "./CategoryFilterStatic";

const CategorySubFilter = ({ slug, cityId, listings,mt }) => {
  // console.log(listings);

  return (
    <>
      <CategoryFilterStatic slug={slug} cityId={cityId} listings={listings} mt={mt}/>
    </>
  );
};

export default CategorySubFilter;
