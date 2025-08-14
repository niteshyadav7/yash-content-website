import CategoryFilter from "@/components/category/categoryFilterPage/CategoryFilter";
import { useParams } from "next/navigation";

const CategoryFilterPage = function () {
  const params = useParams();
  console.log(params?.slug);

  return (
    <div className="mt-48">
      <CategoryFilter slug={params?.slug} />
    </div>
  );
};
export default CategoryFilterPage;
