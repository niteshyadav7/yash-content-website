import CategoryMainFilter from "@/components/categoryFilters/CategoryMainFilter";
import { useRouter } from "next/router";

export default function MainCategoryPage() {
  const router = useRouter();
  const { mainCategory } = router.query;

  return (
    <div className="p-8 mt-40">
      <CategoryMainFilter slug={mainCategory} />
    </div>
  );
}
