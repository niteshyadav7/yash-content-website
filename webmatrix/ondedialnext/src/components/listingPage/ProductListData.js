import Link from "next/link";
import React, { useMemo } from "react";
import Style from "@/styles/productlistingdata.module.scss";
import ProductLeft from "./ProductLeft";

const ProductListData = ({ key, itemList, index }, ref) => {
  const baseUrl = "https://backend.onedialusa.com/assets/img/listing/";

  const getImageUrl = () => {
    return listingItem?.feature_image
      ? baseUrl + listingItem.feature_image
      : "";
  };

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

  return (
    <>
      {/* <div className="w-full max-w-[920px] mx-auto px-2"> */}
      <div
        className={`${Style.ProductData} ${
          index < 2 ? Style.changeBackground : ""
        } flex flex-col md:flex-row gap-4`}
        ref={ref}
      >
        {/* IMAGE */}
        <Link
          href={listingUrl}
          aria-label={listingItem.title}
          className="flex-shrink-0 w-full md:w-[300px]"
        >
          <div className={`${Style.productImage} relative`}>
            <span>
              <img
                src={getImageUrl()}
                alt={listingItem?.title || "Default Image"}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover rounded-md"
              />
            </span>
            <div
              className={`${Style.productImageContent} absolute bottom-2 left-2`}
            >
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

        {/* CONTENT */}
        <div className={`${Style.productContent} flex-1`}>
          <div className={Style.name}>
            {listingItem.slug ? (
              <Link
                href={`/listings/${encodeURIComponent(listingItem.slug)}`}
                className="block text-lg font-semibold hover:underline"
              >
                {listingItem.title}
              </Link>
            ) : (
              <span className="block text-lg font-semibold">
                {listingItem.title}
              </span>
            )}

            <div className={`${Style.itemDetail} flex flex-wrap gap-2 mt-2`}>
              <div
                className={`${Style.ProductRatingDetail} flex items-center gap-2`}
              >
                <h2 className="flex items-center gap-1 text-yellow-500">
                  {listingItem.rating} <i className="fa-solid fa-star"></i>
                </h2>
                <div className={Style.RatingDetail}>
                  <h3>{listingItem.reviews} Reviews</h3>
                </div>
              </div>

              {listingItem.verified && (
                <>
                  <span className={`${Style.verifiedBadge} inline-block`}>
                    <img
                      src={`/img/verfied1.png`}
                      alt="verified"
                      title="Verified"
                      className="w-6 h-6"
                    />
                  </span>
                  {listingItem.premium && (
                    <div className={`${Style.verifiedBadge} inline-block`}>
                      <img
                        src="https://static.vecteezy.com/system/resources/thumbnails/013/195/636/small/premium-quality-badge-with-blue-and-gold-color-png.png"
                        alt="premium"
                        title="Premium"
                        className="w-6 h-6"
                      />
                    </div>
                  )}
                </>
              )}
            </div>

            <h3 className="mt-1 flex items-center gap-1 text-sm text-gray-600">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              <span>{listingItem.address && `${listingItem.address}, `}</span>
            </h3>
          </div>

          {/* DESCRIPTION */}
          <div className={Style.productParagraph}>
            <div
              className={`${Style.productDisc} text-sm text-gray-700`}
              dangerouslySetInnerHTML={{ __html: listingItem.description }}
            />

            {/* BUTTONS */}
            <div className={`${Style.ContactButton} flex flex-wrap gap-2 mt-4`}>
              <a
                href={whatsappUrl}
                className={`${Style.whatsapp} px-3 py-1 text-sm rounded bg-green-500 text-white flex items-center gap-1`}
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                <i className="fa-brands fa-whatsapp"></i> WhatsApp
              </a>

              <button
                type="button"
                className={`${Style.enquiry} px-3 py-1 text-sm rounded bg-blue-500 text-white flex items-center gap-1`}
              >
                <i className="fa-solid fa-question"></i> Enquiry Now
              </button>

              <a
                href="javascript:void(0)"
                className={`${Style.call} px-3 py-1 text-sm rounded bg-yellow-500 text-white flex items-center gap-1`}
              >
                <i className="fa-solid fa-phone"></i> Call Now
              </a>

              <button
                type="button"
                className={`${Style.shareBtn} ${Style.share} px-3 py-1 text-sm rounded bg-gray-500 text-white flex items-center gap-1`}
              >
                <i className="fa-solid fa-share-nodes"></i> Share
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* </div> */}
      {index % 3 === 2 && (
        <>
          {(() => {
            const bannerIndex = index % 9;
            switch (bannerIndex) {
              case 2:
                return (
                  <div className="">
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
                        <p>Get leads instantly on India&apos;s top platform.</p>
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
                  </div>
                );

              case 5:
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
                </div>;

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
};

export default ProductListData;
