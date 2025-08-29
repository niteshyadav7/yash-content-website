import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
const CategorySection = function ({ icon, name, slug }) {
  return (
    <Link href={`/listings/category/${slug}`}>
      <div className="ml-9 hover:cursor-pointer">
        <FontAwesomeIcon
          icon={icon}
          style={{ fontSize: "20px", color: "white" }}
        />

        <div className="text-white text-sm">{name}</div>
      </div>
    </Link>
  );
};

export default CategorySection;
