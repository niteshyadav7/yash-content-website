import React from "react";
import { NextSeo } from "next-seo";
import { fromSlug } from "@/utils";
import { useCanonical } from "@/libs/useCanonical";
import CategorySubFilter from "@/components/categoryFilters/CategorySubFilter";

// ✅ Simple in-memory cache
let cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 60 minutes

const generateSeoMeta = (categoryName, listingsCount) => {
  const title = categoryName
    ? `${categoryName} Listings - OneDial`
    : "Listings - OneDial";
  const description = `Browse ${listingsCount} ${
    categoryName ? categoryName : ""
  } listings on OneDial. Find verified properties, premium listings, and more.`;

  return { title, description };
};

export async function getServerSideProps(context) {
  const { subCategory, mainCategory } = context.params; // slug from URL
  const cityId = 6267;
  const now = Date.now();

  if (cache[subCategory] && now - cache[subCategory].timestamp < CACHE_TTL) {
    return {
      props: {
        cityId,
        subCategory,
        categoryName: cache[subCategory].categoryName,
        listings: cache[subCategory].listings,
        subcategoryData: cache[subCategory].subcategoryData,
        mainCategory,
      },
    };
  }

  try {
    // Fetch categories & lightweight listings together
    const [categoriesData, listingsData] = await Promise.all([
      fetch("https://backend.onedialusa.com/api/categories").then((r) =>
        r.json()
      ),
      fetch(
        "https://backend.onedialusa.com/api/listings?fields=id,slug,title,feature_image,address,city_id,category_id,subcategory_id"
      ).then((r) => r.json()),
    ]);

    const listings = (listingsData?.listings || []).filter(
      (l) => l.city_id === cityId
    );

    // ✅ Find the subcategory by slug
    const allSubcategories = categoriesData?.categories?.flatMap(
      (cat) => cat.subcategories || []
    );
    const matchedSub = allSubcategories.find(
      (sub) => sub.slug.toLowerCase() === subCategory.toLowerCase()
    );

    if (!matchedSub) {
      return {
        props: { cityId, subCategory, categoryName: "", listings: [] },
      };
    }

    const categoryName = matchedSub.name;

    // ✅ Filter listings by subcategory_id
    const filteredListings = listings
      .filter((l) => l.subcategory_id === matchedSub.id)
      .map(({ id, slug, title, feature_image, address, category_id }) => ({
        id,
        slug,
        title: title ?? "",
        feature_image: feature_image ?? null,
        address: address ?? "",
        category_id,
        subcategory_id: matchedSub.id,
      }));

    // ✅ Prepare minimal subcategory data to send as props
    const subcategoryData = {
      id: matchedSub.id,
      name: matchedSub.name,
      slug: matchedSub.slug,
      listings: filteredListings,
    };

    cache[subCategory] = {
      timestamp: now,
      categoryName,
      listings: filteredListings,
      subcategoryData,
    };

    return {
      props: {
        cityId,
        subCategory,
        categoryName,
        listings: filteredListings,
        subcategoryData,
        mainCategory,
      },
    };
  } catch (error) {
    console.error("❌ Failed to fetch subcategory listings:", error.message);
    return {
      props: { cityId, subCategory, categoryName: "", listings: [] },
    };
  }
}

export default function MainSubCategoryPage({
  cityId,
  listings,
  subCategory,
  categoryName,
  subcategoryData,
  mainCategory,
}) {
  const { title, description } = generateSeoMeta(categoryName, listings.length);
  const canonical = useCanonical();

  return (
    <>
      <NextSeo
        title={title}
        description={description}
        canonical={canonical}
        openGraph={{ url: canonical, title, description }}
      />

      <CategorySubFilter
        slug={subCategory}
        cityId={cityId}
        listings={listings}
        mainCategory={mainCategory}
        subcategoryData={subcategoryData} // ✅ Pass subcategory object with ID
      />
    </>
  );
}
