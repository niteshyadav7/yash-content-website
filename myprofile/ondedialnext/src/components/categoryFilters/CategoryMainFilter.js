import React from "react";
import CategoryFilterStaticMain from "./CategoryFilterStaticMain";

const CategoryMainFilter = ({ slug, cityId, listings }) => {
  console.log(listings);

  return (
    <>
      <CategoryFilterStaticMain
        slug={slug}
        cityId={cityId}
        listings={listings}
      />
    </>
  );
};

export default CategoryMainFilter;
