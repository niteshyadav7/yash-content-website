import React from "react";
import Style from "@/styles/categoryleft.module.scss";

const CategoryLeft = ({ localStates, listings }) => {
  return (
    <div className={Style.leftAside}>
      <div className={Style.CategoryList}>
        {localStates.length > 0 &&
          localStates.map((category) => {
            const categorySlug = category.slug;

            const categoryListingsCount = listings.filter(
              (item) => item.category_id === category.id
            ).length;

            return (
              <div key={category.id} className={Style.CategoryBox}>
                <div className={Style.CategoryCard}>
                  <a href={`/category/${categorySlug}`}>
                    {category.name} <span>({categoryListingsCount})</span>
                  </a>
                </div>

                <div className={Style.SubCategoryList}>
                  {category.subcategories
                    ?.filter(
                      (sub) =>
                        sub.name &&
                        sub.id &&
                        sub.slug !== "aaaaa" &&
                        sub.slug !== "deepak"
                    )
                    .map((subcategory) => {
                      const subListingCount = listings.filter(
                        (item) => item.subcategory_id === subcategory.id
                      ).length;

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
