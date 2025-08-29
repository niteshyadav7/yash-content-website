// pages/main-category/[mainCategory].jsx
import CategoryMainFilter from "@/components/categoryFilters/CategoryMainFilter";
import { fromSlug } from "@/utils";

// ✅ Simple in-memory cache
let cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

export async function getServerSideProps(context) {
  const { mainCategory } = context.params;
  const cityId = 6267;
  const categoryName = mainCategory ? fromSlug(mainCategory) : "";
  const now = Date.now();

  // ✅ Serve cached data if fresh
  if (cache[mainCategory] && now - cache[mainCategory].timestamp < CACHE_TTL) {
    return {
      props: {
        cityId,
        mainCategory,
        categoryName,
        listings: cache[mainCategory].data,
      },
    };
  }

  try {
    // ✅ Fetch categories + listings in parallel
    const [categoriesRes, listingsRes] = await Promise.all([
      fetch("https://backend.onedialusa.com/api/categories"),
      fetch("https://backend.onedialusa.com/api/listings", {
        headers: { Connection: "keep-alive" },
      }),
    ]);

    if (!categoriesRes.ok || !listingsRes.ok) {
      throw new Error(`HTTP ${categoriesRes.status} / ${listingsRes.status}`);
    }

    const categoriesData = await categoriesRes.json();
    const listingsData = await listingsRes.json();

    const categories = categoriesData?.categories ?? [];
    const allListings = listingsData?.listings ?? [];

    // ✅ Filter listings by city & category
    const filteredListings = allListings
      .filter((item) => item.city_id === cityId)
      .filter(
        (item) =>
          item.category_name?.toLowerCase() === categoryName.toLowerCase()
      )
      .map((item) => {
        const category = categories.find((c) => c.id === item.category_id);
        const subcategory = category?.subcategories?.find(
          (s) => s.id === item.subcategory_id
        );

        return {
          id: item.id,
          slug: item.slug,
          title: item.title ?? "",
          feature_image: item.feature_image ?? null,
          address: item.address ?? "",
          categoryName: category?.name || "",
          subcategoryName: subcategory?.name || "",
        };
      });

    // ✅ Save in cache
    cache[mainCategory] = { timestamp: now, data: filteredListings };

    return {
      props: {
        cityId,
        mainCategory,
        categoryName,
        listings: filteredListings,
      },
    };
  } catch (error) {
    console.error("❌ Failed to fetch listings:", error.message || error);
    return {
      props: { cityId, mainCategory, categoryName, listings: [] },
    };
  }
}

export default function MainCategoryPage({ cityId, listings, mainCategory }) {
  return (
    <CategoryMainFilter
      slug={mainCategory}
      cityId={cityId}
      listings={listings}
    />
  );
}
