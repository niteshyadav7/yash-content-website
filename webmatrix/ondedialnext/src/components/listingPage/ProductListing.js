import React, { useState } from "react";
import ProductListData from "./ProductListData";
import ProductBanner from "./ProductBanner";
import ProductRight from "./ProductRight";
import Link from "next/link";
import Style from "@/styles/blog.module.scss";
import SortDropdown from "./SortDropdown";
import { fromSlug } from "@/utils";

const ProductListing = ({ cityId, listings, mt, slug }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const totalPages = Math.ceil(listings.length / itemsPerPage);
  const categoryName = fromSlug(slug);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listings.slice(indexOfFirstItem, indexOfLastItem);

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
  // console.log(listings);

  return (
    <>
      <div className={`${mt}`}></div>
      <div className={Style.blogGround}>
        <div className={Style.wrapper}>
          {mt !== "mt-[1px]" && (
            <div className={Style.breadcrumb}>
              <Link href="/">Home</Link> <span> › </span> <span>listings</span>
            </div>
          )}
        </div>
      </div>
      <h1 className="text-3xl font-bold text-gray-800 py-[25px]">
        {mt === "mt-[1px]"
          ? `${listings.length} Top-Rated ${categoryName} Listings in the Miami`
          : `${listings.length} Total Items`}
      </h1>
      <div className="flex justify-start overflow-x-auto whitespace-nowrap">
        <div className="flex gap-4 items-center">
          <span className="text-sm text-black border border-gray-400 w-[50px] justify-center h-[35px] font-medium rounded bg-white relative cursor-pointer flex items-center gap-1.5">
            All
          </span>
          <span className="text-sm text-black border border-gray-400 w-[130px] justify-center h-[35px] font-medium rounded bg-white relative cursor-pointer flex items-center gap-1.5">
            Category
          </span>
          <span className="text-sm text-black border border-gray-400 w-[130px] justify-center h-[35px] font-medium rounded bg-white relative cursor-pointer flex items-center gap-1.5">
            Sub Category
          </span>
          {/* Desktop only */}
          <span className="hidden lg:flex text-sm text-black border border-gray-400 w-[130px] justify-center h-[35px] font-medium rounded bg-white relative cursor-pointer items-center gap-1.5">
            <i className="fa-solid fa-gem text-yellow-500"></i> Premium
          </span>
          <span className="hidden lg:flex text-sm text-black border border-gray-400 w-[130px] justify-center h-[35px] font-medium rounded bg-white relative cursor-pointer items-center gap-1.5">
            <i className="fa-solid fa-check-circle text-blue-500"></i> Verified
          </span>
        </div>

        <div className="absolute left-[60vw] z-30 flex-shrink-0">
          <SortDropdown />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <ProductBanner />

          <div>
            {currentItems.map((item, index) => (
              <ProductListData
                key={item.id || index}
                itemList={item}
                index={index}
              />
            ))}
          </div>
          <div className="mb-5">
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8 space-x-2">
                {/* Prev Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-5 py-2 cursor-pointer rounded-md border ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                      : "bg-white hover:bg-[#007bff]"
                  }`}
                >
                  Prev
                </button>

                {/* Page Numbers */}
                {getPageNumbers().map((page, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      typeof page === "number" && handlePageChange(page)
                    }
                    disabled={page === "..."}
                    className={`px-5 py-2 cursor-pointer rounded-md border ${
                      page === currentPage
                        ? "bg-blue-500 text-white"
                        : page === "..."
                        ? "cursor-default"
                        : "bg-white hover:bg-[#007bff]"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-5 py-2 cursor-pointer rounded-md border ${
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
        </div>
        <div className="mt-4">
          <ProductRight />
        </div>
      </div>
    </>
  );
};

export default ProductListing;
