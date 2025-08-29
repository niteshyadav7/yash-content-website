import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductListData from "../listingPage/ProductListData";
import ProductBanner from "../listingPage/ProductBanner";
import ProductRight from "../listingPage/ProductRight";
import SortDropdown from "../listingPage/SortDropdown";
import useFetch from "@/hooks/useFetch";
import Style from "@/styles/blog.module.scss";
import CategoryDropdown from "../filtersDropDown.js/CategoryDropdown";

const ProductListingC = ({
  cityId,
  listings,
  categoryName,
  subCategoryName,
}) => {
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
      setCategoryNames(data.categories.map((cat) => cat.name));

      // ✅ Auto-select category from slug
      if (categoryName && categoryName !== "All") {
        // Find case-insensitive match
        const selectedCat = data.categories.find(
          (c) => c.name.toLowerCase() === categoryName.toLowerCase()
        );

        if (selectedCat) {
          // Set exact category name from API (e.g. "Restaurants")
          setSelectedCategory(selectedCat.name);

          if (Array.isArray(selectedCat.subcategories)) {
            const subs = selectedCat.subcategories.map((s) => s.name);
            setSubCategories(subs);

            // ✅ Auto-select subcategory if slug provided
            if (
              subCategoryName &&
              subs
                .map((s) => s.toLowerCase())
                .includes(subCategoryName.toLowerCase())
            ) {
              // Match exact case from API
              const matchedSub = subs.find(
                (s) => s.toLowerCase() === subCategoryName.toLowerCase()
              );
              setSelectedSubCategory(matchedSub);
            }
          }
        }
      }
    }
  }, [data, categoryName, subCategoryName]);

  // useEffect(() => {
  //   if (data && data.categories && Array.isArray(data.categories)) {
  //     setCategories(data.categories);
  //     setCategoryNames(data.categories.map((cat) => cat.name));

  //     // ✅ Auto-select category from slug
  //     if (categoryName && categoryName !== "All") {
  //       setSelectedCategory(categoryName);

  //       const selectedCat = data.categories.find(
  //         (c) => c.name.toLowerCase() === categoryName.toLowerCase()
  //       );

  //       if (selectedCat && Array.isArray(selectedCat.subcategories)) {
  //         const subs = selectedCat.subcategories.map((s) => s.name);
  //         setSubCategories(subs);

  //         // ✅ Auto-select subcategory if slug provided
  //         if (subCategoryName && subs.includes(subCategoryName)) {
  //           setSelectedSubCategory(subCategoryName);
  //         }
  //       }
  //     }
  //   }
  // }, [data, categoryName, subCategoryName]);

  // Category change
  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    setSelectedSubCategory("All");
    if (catName === "All") {
      setSubCategories([]);
      return;
    }
    const selected = categories.find((c) => c.name === catName);
    setSubCategories(
      selected && Array.isArray(selected.subcategories)
        ? selected.subcategories.map((sub) => sub.name)
        : []
    );
  };

  // Subcategory change
  const handleSubCategoryChange = (subCat) => {
    setSelectedSubCategory(subCat);
  };

  // Sorting
  const handleSortChange = (option) => {
    setSortOption(option);
  };

  // ✅ Filter Listings (case-insensitive)
  const filteredListings = listings.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      (item.categoryName &&
        item.categoryName.toLowerCase() === selectedCategory.toLowerCase());

    const matchesSubCategory =
      selectedSubCategory === "All" ||
      (item.subcategoryName &&
        item.subcategoryName.toLowerCase() ===
          selectedSubCategory.toLowerCase());

    const matchesPremium = !selectedPremium || item.isPremium === true;
    const matchesVerified = !selectedVerified || item.isVerified === true;

    return (
      matchesCategory && matchesSubCategory && matchesPremium && matchesVerified
    );
  });

  // ✅ Sorting
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortOption === "az") return a.title.localeCompare(b.title);
    if (sortOption === "za") return b.title.localeCompare(a.title);
    return 0;
  });

  // ✅ Pagination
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
    <div className="mx-4 sm:mx-6 lg:mx-[50px]">
      {/* Heading */}
      <h1 className="text-lg sm:text-xl lg:text-2xl text-black py-4">
        <span className="font-extrabold">{sortedListings.length}</span>{" "}
        Top-Rated <span className="font-extrabold">{categoryName}</span>{" "}
        Listings in <span className="font-extrabold">Miami</span>
      </h1>

      {/* Main Layout */}
      <div className="mt-2 flex flex-col lg:flex-row gap-6">
        {/* Left - Listings */}
        <div className="flex-1">
          {/* Filters & Sort */}
          <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex justify-start overflow-x-auto whitespace-nowrap gap-2 pb-2 sm:pb-0">
              {/* All */}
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

              {/* Category */}
              <CategoryDropdown
                label="Category"
                options={["All", ...categoryNames]}
                selected={selectedCategory}
                onSelect={handleCategoryChange}
              />

              {/* Subcategory */}
              {subCategories.length > 0 && (
                <CategoryDropdown
                  label="Sub Category"
                  options={["All", ...subCategories]}
                  selected={selectedSubCategory}
                  onSelect={handleSubCategoryChange}
                />
              )}

              {/* Premium */}
              <span
                className={`hidden lg:flex text-sm px-3 py-2 border rounded cursor-pointer items-center gap-1.5 ${
                  selectedPremium ? "bg-blue-500 text-white" : "bg-white"
                }`}
                onClick={() => setSelectedPremium(!selectedPremium)}
              >
                <i className="fa-solid fa-gem text-yellow-500"></i> Premium
              </span>

              {/* Verified */}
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
                className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border ${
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
                    className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border ${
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
                className={`px-3 sm:px-5 py-1 sm:py-2 rounded-md border ${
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
  );
};

export default ProductListingC;
