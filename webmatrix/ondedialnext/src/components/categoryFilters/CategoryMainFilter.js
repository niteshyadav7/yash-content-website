import React from "react";
import CategoryFilterStatic from "./CategoryFilterStatic";

const CategoryMainFilter = ({ slug,cityId,listings }) => {
  return (
    <>
      <CategoryFilterStatic slug={slug} cityId={cityId} listings={listings}/>
    </>
  );
};

export default CategoryMainFilter;
