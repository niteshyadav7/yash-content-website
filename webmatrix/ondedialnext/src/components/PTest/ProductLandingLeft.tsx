import React, { useState } from "react";
import Style from "../style/productlandingleft.module.scss";
import EnquiryForm from "../Form/EnquireForm";
import Link from "next/link";
import CustomShareModal from "./CustomShareModal";

export interface IType {
  singleListingData: any;
  categoryData: any;
  stateData: any;
}

const ProductLandingLeft: React.FC<IType> = ({
  singleListingData,
  categoryData,
  stateData,
}) => {
  const [enquiry, setEnquiry] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [showShareModal, setShowShareModal] = useState(false);

  const listingContent = singleListingData?.listing?.listing_content?.[0];
  const businessHours = singleListingData?.business_hours ?? [];

  const handleEnquiryForm = () => {
    setEnquiry(false);
    document.documentElement.style.overflow = "";
  };

  const handleEnquiryFormShow = () => {
    setEnquiry(true);
    document.documentElement.style.overflow = "hidden";
  };

  const handleShare = () => {
    setShowShareModal(true);
    document.body.style.overflow = "hidden";
  };

  function formatTo12HourTime(time24: string): string {
    if (!time24) return "";
    const [hoursStr, minutesStr] = time24.split(":");
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`;
  }

  return (
    <>
      <CustomShareModal
        show={showShareModal}
        setShowModal={(v: any) => {
          setShowShareModal(v);
          document.body.style.overflow = "";
        }}
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
        pageTitle={listingContent?.title || "Check this out!"}
      />

      <EnquiryForm
        type="enquire"
        visible={enquiry}
        itemList={listingContent}
        onClose={handleEnquiryForm}
      />

      <div className={Style.postBanner}>
        <Link href="#/">
          <img src="/img/post_banner.avif" alt="Post Property Banner" />
        </Link>
      </div>

      {listingContent && (
        <div className={Style.bannerContent}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/888/888879.png"
            alt="Business Icon"
          />
          <h2>Claim Your Business Listing Today!</h2>
          <p>Get your business verified and increase your visibility.</p>
          <Link href={`/claim-your-listing/${listingContent.slug}`}>
            Claim Now
          </Link>
        </div>
      )}

      <div className={Style.itemRelated}>
        <ul>
          <li onClick={handleEnquiryFormShow}>
            <i className="fa-solid fa-envelope"></i> Send Enquiry
          </li>
          <li onClick={handleShare}>
            <i className="fa-solid fa-share-alt"></i> Share
          </li>
          <li>
            {listingContent && (
              <Link href={`/product/review/${listingContent.slug}`}>
                <i className="fa-solid fa-star"></i> Tap to rate
              </Link>
            )}
          </li>
          {listingContent?.website && (
            <li>
              <a
                href={
                  listingContent.website.startsWith("http")
                    ? listingContent.website
                    : `https://${listingContent.website}`
                }
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                <i className="fa-solid fa-globe"></i> Visit Website
              </a>
            </li>
          )}
        </ul>
      </div>
      {businessHours.length > 0 && (
        <div className={Style.time}>
          <h2>Business Hours</h2>
          <div className={Style.scrollWrapper}>
            <ul>
              {businessHours.map((item: any, index: number) => {
                const isClosed =
                  !item.start_time || !item.end_time || item.is_open !== "1";
                const isActive = activeIndex === index;

                return (
                  <li key={index}>
                    {/* Clickable Header */}
                    <div
                      className={Style.accordionHeader}
                      onClick={() => setActiveIndex(isActive ? null : index)}
                    >
                      <span className={Style.day}>{item.day}</span>
                    </div>

                    <div
                      className={`${Style.accordionContent} ${
                        isActive ? Style.show : ""
                      }`}
                    >
                      <span className={Style.timeValue}>
                        {isClosed
                          ? "Closed"
                          : `${formatTo12HourTime(
                              item.start_time
                            )} - ${formatTo12HourTime(item.end_time)}`}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {categoryData?.categories?.length > 0 && (
        <div className={Style.category}>
          <h2>Browse by Categories</h2>
          <ul>
            {categoryData.categories.map((cat: any) => (
              <li key={cat.id}>
                <Link
                  href={`/listings/category/${cat.name
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  <i className={cat.icon}></i> {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {stateData?.states?.length > 0 && (
        <div className={Style.cities}>
          <h2>Browse by Cities</h2>
          <ul>
            {stateData.states.map((city: any) => (
              <li key={city.id}>
                <Link
                  href={`/listings/city/${city.name
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default ProductLandingLeft;
