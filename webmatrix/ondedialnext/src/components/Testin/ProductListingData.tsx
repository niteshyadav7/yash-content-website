import React, { forwardRef, useEffect, useMemo, useState } from "react";
import Style from "../style/productlistingdata.module.scss";
import { IListingData } from "../redux/Article";
import EnquiryForm from "../Form/EnquireForm";
import CategoryEnquiryForm from "../Form/CategoryEnquiryForm";
import Link from "next/link";
import CustomShareModal from "./CustomShareModal";
import { useAppSelector } from "@/redux/hooks";

interface IType {
  itemList: IListingData;
  index: number;
  userCategory?: any;
}

const ProductListingData = forwardRef<HTMLDivElement, IType>(
  ({ itemList, index, userCategory }, ref) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [shareUrl, setShareUrl] = useState("");

    useEffect(() => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("authToken");
        setIsLoggedIn(!!token);
        setShareUrl(window.location.href);
      }
    }, []);
    const [enquiryform, setEnquiryForm] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [cityName, setCityName] = useState("");
    const [countryName, setCountryName] = useState("");
    const [zipCode, setZipCode] = useState("");
    const { stateData } = useAppSelector((state) => state.detail);

    const categroy = useAppSelector(
      (state) => state.detail.categoryData?.categories
    );

    const listingItem = useMemo(() => {
      const premium = Math.random() > 0.7;
      return {
        ...itemList,
        rating: Math.floor(Math.random() * 3) + 3,
        reviews: Math.floor(Math.random() * 100) + 10,
        premium,
        verified: premium ? true : Math.random() > 0.5,
      };
    }, [itemList]);

    const listingUrl = listingItem.slug
      ? `/listings/${encodeURIComponent(listingItem.slug)}`
      : "#";
    const whatsappUrl = "https://wa.me/919369212707?text=Hi%20there!";

    const fallbackImages = [
      "/img/fallbackimage.webp",
      "/img/fallbackimage1.webp",
      "/img/fallbackimage2.webp",
      "/img/fallbackimage3.webp",
    ];
    const getRandomFallback = () =>
      fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

    const getImageUrl = () => {
      return listingItem?.feature_image
        ? baseUrl + listingItem.feature_image
        : getRandomFallback();
    };
    const baseUrl = "https://backend.onedialusa.com/assets/img/listing/";
    const handleEnquiryClose = () => {
      setEnquiryForm(false);
      document.documentElement.style.overflow = "";
    };

    const [categoryName, categoryIcon, subCategoryName, subCategoryIcon] =
      useMemo(() => {
        if (!categroy || !itemList?.category_id || !itemList?.subcategory_id)
          return ["", "", "", ""];

        const category = categroy.find(
          (cat: any) => cat.id === itemList.category_id
        );
        const subCategory = category?.subcategories?.find(
          (sub: any) => sub.id === itemList.subcategory_id
        );

        return [
          category?.name || "",
          category?.icon || "",
          subCategory?.name || "",
          subCategory?.icon || "",
        ];
      }, [categroy, itemList.category_id, itemList.subcategory_id]);

    useEffect(() => {
      if (stateData?.states.length) {
        const state = stateData.states.find(
          (s) => s.id === listingItem.state_id
        );
        const city = state?.cities?.find((c) => c.id === listingItem.city_id);
        setCityName(city?.name || "");
        setCountryName(
          state?.country_id === 233
            ? "USA"
            : state?.country_id === 91
            ? "India"
            : `Country ID: ${state?.country_id}`
        );
        setZipCode(listingItem.zip || "");
      }
    }, [stateData, listingItem]);

    return (
      <>
        <EnquiryForm
          type="enquire"
          visible={enquiryform}
          itemList={listingItem}
          onClose={handleEnquiryClose}
        />
        <div
          className={`${Style.ProductData} ${
            index < 2 ? Style.changeBackground : ""
          }`}
          ref={ref}
        >
          <Link href={listingUrl} aria-label={listingItem.title}>
            <div className={Style.productImage}>
              <span>
                <img
                  src={getImageUrl()}
                  alt={listingItem?.title || "Default Image"}
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="200"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getRandomFallback();
                  }}
                />
              </span>
              <div className={Style.productImageContent}>
                <div className={Style.ProductImageIcon}>
                  <i className="fa-regular fa-heart" aria-hidden="true"></i>
                  <strong>
                    <i className="fa-solid fa-lock-open" aria-hidden="true"></i>{" "}
                    Open Now
                  </strong>
                </div>
              </div>
            </div>
          </Link>
          <div className={Style.productContent}>
            <div className={Style.name}>
              {listingItem.slug ? (
                <Link
                  href={`/listings/${encodeURIComponent(listingItem.slug)}`}
                >
                  {listingItem.title}
                </Link>
              ) : (
                <span>{listingItem.title}</span>
              )}

              <div className={Style.itemDetail}>
                <div className={Style.ProductRatingDetail}>
                  <h2>
                    {listingItem.rating} <i className="fa-solid fa-star"></i>
                  </h2>
                  <div className={Style.RatingDetail}>
                    <h3>{listingItem.reviews} Reviews</h3>
                  </div>
                </div>
                {listingItem.verified && listingItem.verified && (
                  <>
                    {" "}
                    {listingItem.verified && (
                      <span className={Style.verifiedBadge}>
                        <img
                          src={`/img/verfied1.png`}
                          alt="verified"
                          title="Verified"
                        />
                      </span>
                    )}
                    {listingItem.premium && (
                      <div className={Style.verifiedBadge}>
                        <span>
                          <img
                            src="https://static.vecteezy.com/system/resources/thumbnails/013/195/636/small/premium-quality-badge-with-blue-and-gold-color-png.png"
                            alt="premium"
                            title="Premium"
                          />
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
              <h3>
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                <span>
                  {listingItem.address && `${listingItem.address}, `}
                  {cityName && `${cityName}, `}
                  {zipCode && `${zipCode}, `}
                  {countryName && `${countryName}`}
                </span>
              </h3>
            </div>

            <div className={Style.productParagraph}>
              <div
                className={Style.productDisc}
                dangerouslySetInnerHTML={{ __html: listingItem.description }}
              />
              <div className={Style.categoryName}>
                {categoryName && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {categoryIcon && <i className={categoryIcon}></i>}
                    {categoryName}
                    {subCategoryName && (
                      <div
                        style={{
                          marginLeft: "15px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        {subCategoryIcon && <i className={subCategoryIcon}></i>}
                        {subCategoryName}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className={Style.ContactButton}>
                {isLoggedIn ? (
                  <a
                    href={whatsappUrl}
                    className={Style.whatsapp}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>{" "}
                    WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    className={Style.whatsapp}
                    onClick={() => (window.location.href = "/user/login")}
                  >
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>{" "}
                    WhatsApp
                  </button>
                )}
                <button
                  type="button"
                  className={Style.enquiry}
                  onClick={() => {
                    document.documentElement.style.overflow = "hidden";
                    setEnquiryForm(true);
                  }}
                >
                  <i className="fa-solid fa-question" aria-hidden="true"></i>
                  Enquiry Now
                </button>

                <a
                  href="javascript:void(0)"
                  onClick={() => {
                    window.location.href = `tel:${listingItem.phone}`;
                  }}
                  className={Style.call}
                >
                  <i className="fa-solid fa-phone"></i> Call Now
                </a>

                <button
                  type="button"
                  className={`${Style.shareBtn} ${Style.share}`}
                  onClick={() => setShowModal(true)}
                >
                  <i className="fa-solid fa-share-nodes" aria-hidden="true"></i>{" "}
                  Share
                </button>
                <CustomShareModal
                  show={showModal}
                  setShowModal={setShowModal}
                  pageTitle={listingItem.title}
                  shareUrl={shareUrl}
                />
              </div>
            </div>
          </div>
        </div>
        {index % 3 === 2 && (
          <>
            {(() => {
              const bannerIndex = index % 9;
              switch (bannerIndex) {
                case 2:
                  return (
                    <div className={Style.advertisementBox}>
                      <div className={Style.adImageContainer}>
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/1161/1161388.png"
                          alt="Ad: Free Listing"
                          className={Style.adImage}
                        />
                      </div>
                      <div className={Style.adContent}>
                        <h2>Post Your Property Free</h2>
                        <p>Get leads instantly on India's top platform.</p>
                        <Link
                          href="/free-listing"
                          className={Style.adButton}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          style={{ fontWeight: "400" }}
                        >
                          List Now
                        </Link>
                      </div>
                    </div>
                  );

                case 5:
                  return userCategory ? (
                    <div className={Style.advertisementBox2}>
                      <CategoryEnquiryForm
                        type="left"
                        category={userCategory}
                      />
                    </div>
                  ) : (
                    <div className={Style.advertisementBox2}>
                      <div className={Style.adImageContainer}>
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/3500/3500833.png"
                          alt="Ad: Verified Plans"
                          className={Style.adImage}
                        />
                      </div>
                      <div className={Style.adContent}>
                        <h2>Verified Listings Only</h2>
                        <p>Choose from 100% verified premium properties.</p>
                        <Link
                          href="/verified-properties"
                          className={Style.adButton}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          style={{ fontWeight: "400" }}
                        >
                          Explore Verified
                        </Link>
                      </div>
                    </div>
                  );

                case 8:
                default:
                  return (
                    <div className={Style.advertisementBox1}>
                      <div className={Style.adImageContainer}>
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                          alt="Ad: Builder Plan"
                          className={Style.adImage}
                        />
                      </div>
                      <div className={Style.adContent}>
                        <h2>Builder Packages Starting ₹999</h2>
                        <p>Maximize reach with our exclusive builder plans.</p>
                        <Link
                          href="/builder-plans"
                          className={Style.adButton}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          style={{ fontWeight: "400" }}
                        >
                          View Packages
                        </Link>
                      </div>
                    </div>
                  );
              }
            })()}
          </>
        )}
      </>
    );
  }
);

export default React.memo(ProductListingData);
