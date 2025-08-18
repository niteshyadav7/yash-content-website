// pages/main-category/[mainCategory].jsx
import CategoryMainFilter from "@/components/categoryFilters/CategoryMainFilter";
import { fromSlug } from "@/utils";

// ✅ Simple in-memory cache
let cache = {};
const CACHE_TTL = 30 * 60 * 1000; // 10 minutes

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
    const res = await fetch("https://backend.onedialusa.com/api/listings", {
      headers: { Connection: "keep-alive" },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    // ✅ Filter listings by city & category
    const filteredListings = (data?.listings || [])
      .filter((item) => item.city_id === cityId)
      .filter(
        (item) =>
          item.category_name?.toLowerCase() === categoryName.toLowerCase()
      )
      .map(({ slug, title, feature_image, address, id }) => ({
        id,
        slug,
        title: title ?? "",
        feature_image: feature_image ?? null,
        address: address ?? "",
      }));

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
    // <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-36 mx-auto max-w-full mt-20">
    <CategoryMainFilter
      slug={mainCategory}
      cityId={cityId}
      listings={listings}
      mt={"mt-[1px]"}
    />
    // </main>
  );
}
