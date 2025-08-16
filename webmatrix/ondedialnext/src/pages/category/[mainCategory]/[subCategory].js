import { useRouter } from "next/router";
import CategoryMainFilter from "@/components/categoryFilters/CategoryMainFilter";
import { useEffect, useState } from "react";

export default function SubCategoryPage() {
  const router = useRouter();
  const { subCategory } = router.query;

  const [listings, setListings] = useState([]);
  const [cityId] = useState(6267); // ✅ static city for now
  const [mainCategory, setMainCategory] = useState(null);

  useEffect(() => {
    if (!subCategory) return;

    async function fetchData() {
      try {
        const [categoriesRes, listingsRes] = await Promise.all([
          fetch("https://backend.onedialusa.com/api/categories").then((r) =>
            r.json()
          ),
          fetch("https://backend.onedialusa.com/api/listings").then((r) =>
            r.json()
          ),
        ]);

        // find subcategory by slug
        const allSubcategories =
          categoriesRes?.categories?.flatMap((cat) => cat.subcategories) ?? [];
        const sub = allSubcategories.find((s) => s.slug === subCategory);

        if (!sub) return;

        // find parent category
        const parentCategory = categoriesRes.categories.find((cat) =>
          cat.subcategories?.some((s) => s.id === sub.id)
        );
        setMainCategory(parentCategory?.slug || "");

        // filter listings
        const filteredListings = (listingsRes?.listings ?? []).filter(
          (l) => l.subcategory_id === sub.id && l.city_id === cityId
        );

        setListings(filteredListings);
      } catch (err) {
        console.error("❌ Error fetching subcategory listings:", err);
      }
    }

    fetchData();
  }, [subCategory, cityId]);

  if (!subCategory) return <p className="p-8 mt-40">Loading...</p>;

  return (
    <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-36 mx-auto max-w-full mt-20">
      <CategoryMainFilter
        slug={mainCategory}
        cityId={cityId}
        listings={listings}
      />
    </main>
  );
}
