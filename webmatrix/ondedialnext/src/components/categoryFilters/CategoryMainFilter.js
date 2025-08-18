import React from "react";
import CategoryFilterStatic from "./CategoryFilterStatic";

const CategoryMainFilter = ({ slug, cityId, listings, mt }) => {
  return (
    <>
      <CategoryFilterStatic
        slug={slug}
        cityId={cityId}
        listings={listings}
        mt={mt}
      />
    </>
  );
};

export default CategoryMainFilter;
