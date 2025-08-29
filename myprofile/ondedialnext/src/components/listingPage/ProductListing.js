import React, { useState, useEffect } from "react";
import ProductListData from "./ProductListData";
import ProductBanner from "./ProductBanner";
import ProductRight from "./ProductRight";
import Link from "next/link";
import Style from "@/styles/blog.module.scss";
import SortDropdown from "./SortDropdown";
import CategoryDropdown from "../filtersDropDown.js/CategoryDropdown";
import useFetch from "@/hooks/useFetch";

const ProductListing = ({ cityId, listings, categoryName }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  // Filters
  const [categories, setCategories] = useState([]);
  const [categoryNames, setCategoryNames] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [subCategories, setSubCategories] = useState([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [selectedPremium, setSelectedPremium] = useState(false);
  const [selectedVerified, setSelectedVerified] = useState(false);
  const [sortOption, setSortOption] = useState("default");

  // ✅ Reset all filters
  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedSubCategory("All");
    setSelectedPremium(false);
    setSelectedVerified(false);
    setSortOption("default");
  };

  // Fetch categories
  const { data, loading, error } = useFetch(
    "https://backend.onedialusa.com/api/categories"
  );

  useEffect(() => {
    if (data && data.categories && Array.isArray(data.categories)) {
      setCategories(data.categories);
      const cats = data.categories.map((cat) => cat.name);
      setCategoryNames(cats);
    }
  }, [data]);

  // Category change
  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    setSelectedSubCategory("All");
    if (catName === "All") {
      setSubCategories([]);
      return;
    }
    const selected = categories.find((c) => c.name === catName);
    if (selected && Array.isArray(selected.subcategories)) {
      setSubCategories(selected.subcategories.map((sub) => sub.name));
    } else {
      setSubCategories([]);
    }
  };

  // Subcategory change
  const handleSubCategoryChange = (subCat) => {
    setSelectedSubCategory(subCat);
  };

  // Sort change
  const handleSortChange = (option) => {
    setSortOption(option);
  };

  // Filtering logic
  const filteredListings = listings.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.categoryName === selectedCategory;

    const matchesSubCategory =
      selectedSubCategory === "All" ||
      item.subcategoryName === selectedSubCategory;

    const matchesPremium = !selectedPremium || item.isPremium === true;
    const matchesVerified = !selectedVerified || item.isVerified === true;

    return (
      matchesCategory && matchesSubCategory && matchesPremium && matchesVerified
    );
  });

  // Sorting logic
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortOption === "az") {
      return a.title.localeCompare(b.title);
    } else if (sortOption === "za") {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  // Pagination
  const itemsPerPage = 9;
  const totalPages = Math.ceil(sortedListings.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedListings.slice(indexOfFirstItem, indexOfLastItem);

  // Mobile detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = () => {
    let pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, "...", totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        ];
      } else {
        pages = [
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        ];
      }
    }
    return pages;
  };

  return (
    <>
      <div className="mt-20"></div>
      <div className="mx-4 sm:mx-6 lg:mx-[50px]">
        {/* Heading */}
        <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-600 py-4">
          {sortedListings.length} Top-Rated {categoryName} Listings in Miami
        </h1>

        {/* Breadcrumb */}
        <div className={Style.blogGround}>
          <div className={Style.wrapper}>
            <div className={`${Style.breadcrumb} text-sm sm:text-base`}>
              <Link href="/">Home</Link>
              <span> › </span>
              <Link href="">Listings</Link>
              <span> › </span>
              <Link href="/category">Category</Link>
              <span> </span>
              <span>{categoryName}</span>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="mt-6 flex flex-col lg:flex-row gap-6">
          {/* Left - Listings */}
          <div className="flex-1">
            {/* Filters & Sort */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Tabs */}
              <div className="flex justify-start overflow-x-auto whitespace-nowrap gap-2 pb-2 sm:pb-0">
                {/* All Button */}
                <span
                  className={`text-sm px-3 py-2 border rounded cursor-pointer ${
                    selectedCategory === "All" &&
                    selectedSubCategory === "All" &&
                    !selectedPremium &&
                    !selectedVerified &&
                    sortOption === "default"
                      ? "bg-blue-500 text-white"
                      : "bg-white"
                  }`}
                  onClick={resetFilters}
                >
                  All
                </span>

                {/* Category Dropdown */}
                <CategoryDropdown
                  label="Category"
                  options={["All", ...categoryNames]}
                  selected={selectedCategory} // ✅ controlled
                  onSelect={handleCategoryChange}
                />

                {/* Sub Category Dropdown */}
                {subCategories.length > 0 && (
                  <CategoryDropdown
                    label="Sub Category"
                    options={["All", ...subCategories]}
                    selected={selectedSubCategory} // ✅ controlled
                    onSelect={handleSubCategoryChange}
                  />
                )}

                {/* Premium Filter */}
                <span
                  className={`hidden lg:flex text-sm px-3 py-2 border rounded cursor-pointer items-center gap-1.5 ${
                    selectedPremium ? "bg-blue-500 text-white" : "bg-white"
                  }`}
                  onClick={() => setSelectedPremium(!selectedPremium)}
                >
                  <i className="fa-solid fa-gem text-yellow-500"></i> Premium
                </span>

                {/* Verified Filter */}
                <span
                  className={`hidden lg:flex text-sm px-3 py-2 border rounded cursor-pointer items-center gap-1.5 ${
                    selectedVerified ? "bg-blue-500 text-white" : "bg-white"
                  }`}
                  onClick={() => setSelectedVerified(!selectedVerified)}
                >
                  <i className="fa-solid fa-check-circle text-blue-500"></i>{" "}
                  Verified
                </span>
              </div>

              {/* SortDropdown */}
              <div className="flex-shrink-0 w-full sm:w-auto">
                <SortDropdown onSelect={handleSortChange} />
              </div>
            </div>

            {/* Loading/Error */}
            {loading && (
              <p className="text-gray-500 mt-2">Loading categories...</p>
            )}
            {error && (
              <p className="text-red-500 mt-2">Error fetching categories</p>
            )}

            {/* Product Banner */}
            <ProductBanner />

            {/* Listings */}
            <div className="mt-6">
              {currentItems.map((item, index) => (
                <ProductListData
                  key={item.id || index}
                  itemList={item}
                  index={index}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8 space-x-2 flex-wrap">
                {/* Prev */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border text-sm sm:text-base ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                      : "bg-white hover:bg-[#007bff]"
                  }`}
                >
                  Prev
                </button>

                {/* Page Numbers */}
                {getPageNumbers().map((page, idx) => {
                  if (
                    isMobile &&
                    typeof page === "number" &&
                    page > 3 &&
                    page !== totalPages
                  )
                    return null;

                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        typeof page === "number" && handlePageChange(page)
                      }
                      disabled={page === "..."}
                      className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border text-sm sm:text-base ${
                        page === currentPage
                          ? "bg-blue-500 text-white"
                          : page === "..."
                          ? "cursor-default"
                          : "bg-white hover:bg-[#007bff]"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                {/* Next */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border text-sm sm:text-base ${
                    currentPage === totalPages
                      ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                      : "bg-white hover:bg-[#007bff]"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Right - Sidebar */}
          <div className="lg:w-[300px] w-full space-y-4 sm:space-y-6">
            <ProductRight />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductListing;
