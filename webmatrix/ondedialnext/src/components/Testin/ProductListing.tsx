import React, { useEffect, useState } from "react";
import Style from "../style/productlisting.module.scss";
import { useAppDispatch } from "../redux/hooks";
import { fetchListing } from "../redux/Slice";
import Question from "../component/Question";
import SeachResultOverlay from "../component/SeachResultOverlay";
import ProductBanner from "./ProductBanner";
import ProductDivide from "./ProductDivide";
import ProductListingData from "./ProductListingData";
import ProductRightContent from "./ProductRightContent";
import { getProductsFromDB, saveProductsToDB } from "../indexDb/productDb";
import defaultData from "../json/product.json";
import Link from "next/link";

interface ProductListingProps {
  listings?: any[];
}

const ProductListing = ({ listings = [] }: ProductListingProps) => {
  const dispatch = useAppDispatch();
  const [overlay, setOverlay] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [localListings, setLocalListings] = useState<any[]>([]);
  const [sortedListings, setSortedListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const filterValidItems = (items: any[]) => {
    const keysToCheck = [
      "title",
      "address",
      "phone",
      "category_name",
      "zip",
      "employee_count",
    ];
    return items.filter((item) =>
      keysToCheck.some(
        (key) =>
          item[key] !== null && item[key] !== "" && item[key] !== undefined
      )
    );
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      if (listings.length) {
        const valid = filterValidItems(listings);
        setLocalListings(valid);
        setSortedListings(valid);
        await saveProductsToDB(valid);
        setLoading(false);
        return;
      }
      const localProducts = await getProductsFromDB();

      if (localProducts?.length) {
        const valid = filterValidItems(localProducts);
        setLocalListings(valid);
        setSortedListings(valid);
        setLoading(false);
        return;
      }
      try {
        const apiData = await dispatch(fetchListing()).unwrap();
        const valid = filterValidItems(apiData?.listings || []);
        if (valid.length) {
          setLocalListings(valid);
          setSortedListings(valid);
          await saveProductsToDB(valid);
        } else {
          const fallback = filterValidItems(defaultData);
          setLocalListings(fallback);
          setSortedListings(fallback);
        }
      } catch {
        const fallback = filterValidItems(defaultData);
        setLocalListings(fallback);
        setSortedListings(fallback);
      }

      setLoading(false);
    };

    loadData();
  }, [dispatch, listings]);

  const sortListings = (type: string) => {
    let sorted = [...localListings];
    switch (type) {
      case "popular":
        sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case "trending":
        sorted.sort(
          (a, b) => (b.trending_score || 0) - (a.trending_score || 0)
        );
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "name":
        sorted.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
        break;
      default:
        sorted = [...localListings];
    }
    setSortedListings(sorted);
    setCurrentPage(1);
  };

  const currentItems = sortedListings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedListings.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const renderPaginationButtons = () => {
    let pages = [];
    pages.push(
      <button
        key={1}
        onClick={() => handlePageChange(1)}
        className={currentPage === 1 ? Style.active : ""}
      >
        1
      </button>
    );
    if (currentPage > 3) pages.push(<span key="start-ellipsis">...</span>);
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={currentPage === i ? Style.active : ""}
        >
          {i}
        </button>
      );
    }
    if (currentPage < totalPages - 2)
      pages.push(<span key="end-ellipsis">...</span>);
    if (totalPages > 1)
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className={currentPage === totalPages ? Style.active : ""}
        >
          {totalPages}
        </button>
      );
    return pages;
  };

  return (
    <>
      <div className={Style.container}>
        {overlay && (
          <SeachResultOverlay handleClick={() => setOverlay(false)} />
        )}
        <div className={Style.wrapper}>
          <div className={Style.mainbox}>
            <div className={Style.breadcrumb}>
              <Link href="/">Home</Link>
              <i className="fa-solid fa-angle-right"></i>
              <span>All Item</span>
            </div>
            <div className={Style.title}>
              <h1>{localListings.length} Total Items</h1>
            </div>
            <div className={Style.Main}>
              <div className={Style.leftAside}>
                <ProductDivide onSortChange={sortListings} />
                <ProductBanner />
                <div className={Style.listItem}>
                  {loading ? (
                    <div className={Style.loader}></div>
                  ) : (
                    currentItems.map((item, index) => (
                      <ProductListingData
                        key={item.id || index}
                        itemList={item}
                        index={index}
                      />
                    ))
                  )}
                </div>
                <div className={Style.paginationButton}>
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  {renderPaginationButtons()}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              </div>
              <div className={Style.rightAside}>
                <ProductRightContent handleOverlay={() => setOverlay(true)} />
              </div>
            </div>
            <Question />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductListing;
