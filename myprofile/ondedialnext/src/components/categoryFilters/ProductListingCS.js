import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductListData from "../listingPage/ProductListData";
import ProductBanner from "../listingPage/ProductBanner";
import ProductRight from "../listingPage/ProductRight";
import SortDropdown from "../listingPage/SortDropdown";
import Style from "@/styles/blog.module.scss";

const ProductListingCS = ({
  cityId,
  listings,
  categoryName,
  mainCategory,
  subCategoryName,
}) => {
  const cityName = "Miami";
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  console.log(mainCategory);

  const itemsPerPage = 9;
  const totalPages = Math.ceil(listings.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listings.slice(indexOfFirstItem, indexOfLastItem);

  // Detect mobile for pagination simplification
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
      <div className="mx-4 sm:mx-6 lg:mx-[50px]">
        {/* Heading */}
        <h1 className="text-lg sm:text-xl lg:text-2xl text-black py-4">
          <span className="font-bold text-black">{listings.length}</span>{" "}
          Top-Rated{" "}
          {subCategoryName ? (
            <>
              <span className="font-bold text-black">{subCategoryName}</span>{" "}
              under Listings in{" "}
              <span className="font-bold text-black">{cityName}</span>
            </>
          ) : (
            <>
              <span className="font-bold text-black">{categoryName}</span> under{" "}
              <span className="font-bold text-black">{mainCategory}</span>{" "}
              Listings in{" "}
              <span className="font-bold text-black">{cityName}</span>
            </>
          )}
        </h1>

        {/* Main Layout */}
        <div className="mt-2 flex flex-col lg:flex-row gap-6">
          {/* Left - Listings */}
          <div className="flex-1">
            {/* Filters & Sort */}
            <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Tabs */}
              <div className="flex justify-start overflow-x-auto whitespace-nowrap gap-2 pb-2 sm:pb-0">
                <span className="text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer">
                  All
                </span>
                <span className="text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer">
                  Category
                </span>
                <span className="text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer">
                  Sub Category
                </span>
                <span className="hidden lg:flex text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer items-center gap-1.5">
                  <i className="fa-solid fa-gem text-yellow-500"></i> Premium
                </span>
                <span className="hidden lg:flex text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer items-center gap-1.5">
                  <i className="fa-solid fa-check-circle text-blue-500"></i>{" "}
                  Verified
                </span>
              </div>

              {/* SortDropdown */}
              <div className="flex-shrink-0 w-full sm:w-auto">
                <SortDropdown />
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
                {/* Prev Button */}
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
                  // Hide extra numbers on mobile except last page
                  if (
                    isMobile &&
                    typeof page === "number" &&
                    page > 3 &&
                    page !== totalPages
                  ) {
                    return null;
                  }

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

                {/* Next Button */}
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

export default ProductListingCS;
