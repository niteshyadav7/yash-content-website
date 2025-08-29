import React from "react";
import CategoryFilterStaticSub from "./CategoryFilterStaticSub";

const CategorySubFilter = ({ slug, cityId, listings, mainCategory }) => {
  return (
    <>
      <CategoryFilterStaticSub
        slug={slug}
        cityId={cityId}
        listings={listings}
        mainCategory={mainCategory}
      />
    </>
  );
};

export default CategorySubFilter;
