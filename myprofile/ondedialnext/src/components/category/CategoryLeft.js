import React from "react";
import Style from "@/styles/categoryleft.module.scss";

const CategoryLeft = ({ localStates }) => {
  return (
    <div className={Style.leftAside}>
      <div className={Style.CategoryList}>
        {localStates.length > 0 &&
          localStates.map((category) => {
            const categorySlug = category.slug;

            // Count all listings: direct + subcategories
            const categoryListingsCount =
              (category.listings?.length ?? 0) +
              (category.subcategories?.reduce(
                (acc, sub) => acc + (sub.listings?.length ?? 0),
                0
              ) ?? 0);

            return (
              <div key={category.id} className={Style.CategoryBox}>
                {/* Main Category */}
                <div className={Style.CategoryCard}>
                  <a href={`/category/${categorySlug}`}>
                    {category.name} <span>({categoryListingsCount})</span>
                  </a>
                </div>

                {/* Subcategories */}
                <div className={Style.SubCategoryList}>
                  {(category.subcategories ?? [])
                    .filter(
                      (sub) =>
                        sub.name &&
                        sub.id &&
                        sub.slug !== "aaaaa" &&
                        sub.slug !== "deepak"
                    )
                    .map((subcategory) => {
                      const subListingCount = subcategory.listings?.length ?? 0;

                      return (
                        <a
                          href={`/category/${categorySlug}/${subcategory.slug}`}
                          key={subcategory.id}
                          className={Style.subcategory}
                        >
                          {subcategory.name} <span>({subListingCount})</span>
                        </a>
                      );
                    })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CategoryLeft;
