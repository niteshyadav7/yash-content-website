import React, { useEffect, useState } from "react";
import Style from "@/styles/categorydata.module.scss";
import CategoryLeft from "./CategoryLeft";
import CategoryRight from "./CategoryRight";

const CategoryData = ({ categories, listings }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCategory, setFilteredCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const matches = categories
        .filter((category) =>
          category.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map((category) => ({
          ...category,
          stateSlug: category.slug,
        }));
      setFilteredCategory(matches);
    } else {
      setFilteredCategory([]);
    }
  }, [searchTerm, categories]);

  return (
    <>
      <div className={Style.container}>
        <div className={Style.mainbox}>
          <div className={Style.wrapper}>
            <div className={Style.text}>
              <h1>
                Find the Right Category for Every <br />
                Business.
              </h1>

              <div className={Style.searchbox}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (filteredCategory.length > 0) {
                      const city = filteredCategory[0];
                      window.location.href = `/usa/${city.stateSlug}/${city.slug}`;
                    }
                  }}
                >
                  <div className={Style.box}>
                    <input
                      type="text"
                      placeholder="Enter Category name"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit">Search</button>
                  </div>

                  {filteredCategory.length > 0 && (
                    <ul className={Style.dropdownSearch}>
                      {filteredCategory.map((category, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setSearchTerm(category.name);
                            setFilteredCategory([]);
                            window.location.href = `/category/${category.stateSlug}`;
                          }}
                        >
                          {category.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </form>
              </div>

              <div className={Style.quickLink}>
                <ul>
                  <span>Top SubCategory :</span>
                  {categories
                    .flatMap(
                      (state) =>
                        state.subcategories?.map((subcategory) => ({
                          name: subcategory.name,
                          slug: subcategory.slug,
                          stateSlug: state.name,
                          id: subcategory.id,
                        })) || []
                    )
                    .filter(
                      (subcategory) =>
                        subcategory.slug !== "aaaaa" &&
                        subcategory.slug !== "deepak"
                    )
                    .slice(0, 8)
                    .map((subcategory) => (
                      <li key={subcategory.id}>
                        <a
                          href={`/category/${subcategory.stateSlug
                            .toLowerCase()
                            .replaceAll(" ", "-")}/${subcategory.name
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >
                          {subcategory.name}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className={Style.Image}>
              <span>
                <img
                  src="https://t4.ftcdn.net/jpg/03/21/49/17/360_F_321491746_tJimdq0ZS7F6wGKpaGOeL7EQjcdlaeqK.jpg"
                  alt="Category"
                />
              </span>
              <div className={Style.border}></div>

              <div className={Style.states}>
                <ul>
                  {categories.slice(0, 8).map((item) => (
                    <li key={item.id}>
                      <a href={`/category/${item.slug}`}>{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={Style.round}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>

        <div className={Style.StateContainer}>
          <div className={Style.Content}>
            <CategoryLeft localStates={categories} listings={listings} />
            <CategoryRight />
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryData;
