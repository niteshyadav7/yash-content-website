import React, { useEffect, useState } from "react";
import Style from "@/styles/bloglandingright.module.scss";
import { useAppDispatch } from "../redux/hooks";
import { fetchListing } from "../redux/Slice";
import { getProductsFromDB, saveProductsToDB } from "../indexDb/productDb";
import Link from "next/link";
import { useRouter } from "next/router";

const BlogLandingRight = ({ categories = [], recent_blogs = [], details }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [listing, setListing] = useState([]);
  const [search, setSearch] = useState("");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";
  const baseUrl1 = "https://backend.onedialusa.com/assets/img/listing/";

  const handleSearch = () => {
    router.push(`/blog/category/${search.toLowerCase().replace(/ /g, "-")}`);
  };

  useEffect(() => {
    const loadListingData = async () => {
      const dbData = await getProductsFromDB();
      if (dbData.length > 0) {
        dispatch({
          type: "detail/setListingData",
          payload: { listings: dbData },
        });
        setListing(dbData);
      } else {
        const result = await dispatch(fetchListing());
        if (result?.payload?.listings) {
          saveProductsToDB(result.payload.listings);
          setListing(result.payload.listings);
        }
      }
    };

    loadListingData();
  }, [dispatch]);

  const categoryName = details?.categoryName || "Category not found";
  const filterListing = listing.filter(
    (item) =>
      item.category_name?.toLowerCase().trim() ===
      categoryName.toLowerCase().trim()
  );

  return (
    <div className={Style.rightAside}>
      {/* Search box */}
      <div className={Style.searchBox}>
        <input
          type="text"
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>
          <i className="fas fa-search"></i>
        </button>
      </div>

      {/* Recent Blogs */}
      <div className={Style.section}>
        <h3>Recent Blogs</h3>
        <ul className={Style.recentBlogs}>
          {recent_blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blog/${encodeURIComponent(blog.slug)}`}>
                <span>
                  <img
                    loading="lazy"
                    src={baseUrl + blog.image}
                    alt={blog.title}
                    width={100}
                    height={70}
                    onError={(e) => (e.currentTarget.src = "/fallback.jpg")}
                  />
                </span>
                <h2>{blog.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Related Listings */}
      {filterListing.length > 0 && (
        <div className={Style.section}>
          <h3>Related Listings</h3>
          <ul className={Style.relatedList}>
            {filterListing.slice(0, 5).map((item) => (
              <li key={item.id}>
                <Link href={`/listings/${encodeURIComponent(item.slug)}`}>
                  <span>
                    <img
                      loading="lazy"
                      src={baseUrl1 + item.feature_image}
                      alt={item.title}
                      width={100}
                      height={70}
                      onError={(e) => (e.currentTarget.src = "/fallback.jpg")}
                    />
                  </span>
                  <h2>{item.title}</h2>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Categories */}
      <div className={Style.section}>
        <h3>Categories</h3>
        <ul className={Style.categoryList}>
          {(showAllCategories ? categories : categories.slice(0, 5)).map(
            (cat) => (
              <li key={cat.id} className={Style.categoryItem}>
                <Link href={`/blog/category/${encodeURIComponent(cat.slug)}`}>
                  <i className="fas fa-tag"></i>
                  <span>{cat.name}</span>
                  <span className={Style.count}>({cat.blogCount})</span>
                </Link>
              </li>
            )
          )}
        </ul>
        {categories.length > 5 && (
          <button
            onClick={() => setShowAllCategories((prev) => !prev)}
            className={Style.showToggleBtn}
          >
            <span className={Style.line} />
            {showAllCategories ? "Show Less" : "Show All"}
            <span className={Style.line} />
          </button>
        )}
      </div>
    </div>
  );
};

export default BlogLandingRight;
