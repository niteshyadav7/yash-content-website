import { useEffect, useState } from "react";
import Style from "../style/productDivide.module.scss";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchCategory } from "../redux/Slice";
import Link from "next/link";
import { useRouter } from "next/router";

const ProductDivide = ({
  onSortChange,
}: {
  onSortChange: (type: string) => void;
}) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.detail);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [selectedSortLabel, setSelectedSortLabel] = useState("Sort");
  const [subCategoryDropdownOpen, setSubCategoryDropdownOpen] = useState(false);

  const { userCategory, city } = router.query;

  const sortOptions = [
    { name: "Default", type: "default" },
    { name: "Popular", type: "popular" },
    { name: "Trending", type: "trending" },
    { name: "Rating", type: "rating" },
    { name: "Name (A-Z)", type: "name" },
  ];

  useEffect(() => {
    dispatch(fetchCategory());
  }, [dispatch]);

  const slugToName = (slug: string | string[] | undefined): string => {
    if (!slug || !data?.categoryData?.categories) return "Category";
    const slugStr = Array.isArray(slug) ? slug[0] : slug;
    const category = data.categoryData.categories.find(
      (cat) => cat.name.toLowerCase().replace(/ /g, "-") === slugStr
    );
    return category ? category.name : "Category";
  };

  const selectedCategory = slugToName(userCategory);

  const handleSortClick = (type: string) => {
    onSortChange(type);
    const selected = sortOptions.find((option) => option.type === type);
    setSelectedSortLabel(selected?.name || "Sort");
    setSortDropdownOpen(false);
  };

  const handleCategorySelect = (slug: string, parentSlug?: string) => {
    setCategoryDropdownOpen(false);
    setSubCategoryDropdownOpen(false);
    if (parentSlug) {
      router.push(`/category/${parentSlug}/${slug}`);
      return;
    }
    let currentCity = typeof city === "string" ? city : undefined;

    const path = router.asPath;
    const pathParts = path.split("/");

    if (!currentCity) {
      if (path.includes("/usa/") && pathParts.length >= 3) {
        currentCity = pathParts[2];
      } else if (path.includes("/listings/search/") && pathParts.length >= 5) {
        currentCity = pathParts[4];
      } else if (path.includes("/listings/city/") && pathParts.length >= 4) {
        currentCity = pathParts[3];
      }
    }

    const categorySlug = slug;

    if (currentCity) {
      router.push(`/listings/search/${categorySlug}/${currentCity}`);
    } else {
      router.push(`/listings/category/${categorySlug}`);
    }
  };

  return (
    <div className={Style.divide}>
      <div className={Style.data}>
        <Link
          href={{
            pathname: "/all-product",
            query: city ? { city } : {},
          }}
          passHref
          className={selectedCategory === "Category" ? Style.active : ""}
        >
          All
        </Link>

        <span
          onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter")
              setCategoryDropdownOpen(!categoryDropdownOpen);
          }}
        >
          {selectedCategory}{" "}
          <i
            className={`fa-solid fa-angle-down ${
              categoryDropdownOpen ? Style.active : ""
            }`}
          ></i>
          <div
            className={`${Style.dropCategory} ${
              categoryDropdownOpen ? Style.active : ""
            }`}
          >
            {data.categoryData?.categories?.map((cat) => {
              const slug = cat.name.toLowerCase().replace(/ /g, "-");

              return (
                <span
                  key={cat.id}
                  onClick={() => handleCategorySelect(slug)}
                  className={Style.subCategoryItem}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCategorySelect(slug);
                  }}
                >
                  {cat.name}
                </span>
              );
            })}
          </div>
        </span>

        <span
          onClick={() => setSubCategoryDropdownOpen(!subCategoryDropdownOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter")
              setSubCategoryDropdownOpen(!subCategoryDropdownOpen);
          }}
        >
          Sub Category{" "}
          <i
            className={`fa-solid fa-angle-down ${
              subCategoryDropdownOpen ? Style.active : ""
            }`}
          ></i>
          <div
            className={`${Style.dropCategory} ${
              subCategoryDropdownOpen ? Style.active : ""
            }`}
          >
            {data.categoryData?.categories
              ?.filter((cat) => {
                if (userCategory) {
                  return (
                    cat.name.toLowerCase().replace(/ /g, "-") === userCategory
                  );
                }
                return true;
              })
              .flatMap((cat) => {
                const parentSlug = cat.name.toLowerCase().replace(/ /g, "-");

                return (cat.subcategories || [])
                  .filter(
                    (sub: any) =>
                      sub.name.toLowerCase() !== "aaaaa" &&
                      sub.name.toLowerCase() !== "deepak"
                  )
                  .map((sub: any) => {
                    const subSlug = sub.name.toLowerCase().replace(/ /g, "-");

                    return (
                      <span
                        key={sub.id}
                        onClick={() =>
                          handleCategorySelect(subSlug, parentSlug)
                        }
                        className={Style.subCategoryItem}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter")
                            handleCategorySelect(subSlug, parentSlug);
                        }}
                      >
                        {sub.name}
                      </span>
                    );
                  });
              })}
          </div>
        </span>

        <span className={Style.desktopOnly}>
          <i className="fa-solid fa-gem"></i>
          Premium
        </span>
        <span className={Style.desktopOnly}>
          <i className="fa-solid fa-check-circle"></i>
          Verified
        </span>
      </div>

      <div className={Style.sort}>
        <div
          className={Style.sortToggle}
          onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") setSortDropdownOpen(!sortDropdownOpen);
          }}
        >
          <img
            src="https://akam.cdn.jdmagicbox.com/images/icontent/newwap/newprot_w/result_filter_icon.svg"
            alt="Sort Icon"
            className={Style.sortIcon}
          />
          <span className={`${Style.selectedSortLabel} ${Style.hideOnMobile}`}>
            {selectedSortLabel}
          </span>

          <i
            className={`fa-solid fa-angle-down ${
              sortDropdownOpen ? Style.show : ""
            }`}
          ></i>
        </div>

        <div className={`${Style.drop} ${sortDropdownOpen ? Style.show : ""}`}>
          {sortOptions.map(({ name, type }) => (
            <a
              href="#"
              key={type}
              onClick={(e) => {
                e.preventDefault();
                handleSortClick(type);
              }}
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDivide;
