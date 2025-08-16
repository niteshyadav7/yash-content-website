import CategorySubFilter from "@/components/categoryFilters/CategorySubFilter";
import { useRouter } from "next/router";

export default function SubCategoryPage() {
  const router = useRouter();
  const { subCategory } = router.query;

  return (
    <div className="p-8 mt-40">
      <CategorySubFilter slug={subCategory} />
    </div>
  );
}
