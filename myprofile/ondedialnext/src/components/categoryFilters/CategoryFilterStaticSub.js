// pages/category-filter.jsx
import React from "react";
import Style from "@/styles/categoryfilter.module.scss";
import Link from "next/link";
import { fromSlug } from "@/utils";
import CategoryData from "../category/CategoryData";
// import ProductListingMain from "../listingPage/ProductListingMain";
import ProductListingMainC from "./ProductListingMainC";
import ProductListingSubC from "./ProductListingSubC";

const defaultImages = [
  "https://wallpapers.com/images/hd/the-american-state-of-florida-ms5bnvwedsbx3j6c.jpg",
  "https://images.pexels.com/photos/37646/new-york-skyline-new-york-city-city-37646.jpeg",
  "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b",
  "https://t4.ftcdn.net/jpg/01/14/62/09/360_F_114620950_cVKI6ECnKJLdO2RD4uGM0OLebRD5opOG.jpg",
];

const CategoryFilterStaticSub = ({ slug, cityId, listings, mainCategory }) => {
  // Pick a random image on every page load
  const randomIndex = Math.floor(Math.random() * defaultImages.length);
  const backgroundImage = defaultImages[randomIndex];
  const categoryName = fromSlug(slug);

  return (
    <div className={Style.container}>
      <div className={Style.Content}>
        {/* Banner */}
        <div
          className={Style.banner}
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className={Style.wrapper}>
            <div className={Style.breadcrumb}>
              <Link href="/">Home</Link>
              <i className="fa-solid fa-angle-right"></i>
              <Link href="/category">Category</Link>
              <i className="fa-solid fa-angle-right"></i>
              <span>{categoryName}</span>
            </div>
            <div className={Style.title}>
              <h1>{categoryName}</h1>
            </div>
          </div>
        </div>
        {/* filter */}

        <main className="overflow-auto px-2 sm:px-4 lg:px-[60px] mx-auto max-w-full">
          <ProductListingSubC
            listings={listings}
            cityId={cityId}
            slug={slug}
            mainCategory={mainCategory}
          />
        </main>
      </div>
    </div>
  );
};

export default CategoryFilterStaticSub;
