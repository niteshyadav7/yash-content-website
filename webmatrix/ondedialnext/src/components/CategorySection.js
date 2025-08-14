import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
const CategorySection = function ({ icon, name, slug }) {
  return (
    <Link href={`/listings/category/${slug}`}>
      <div className="ml-10 hover:cursor-pointer">
        <FontAwesomeIcon icon={icon} className="text-white w-5 h-5" />
        <div className="text-white">{name}</div>
      </div>
    </Link>
  );
};

export default CategorySection;
