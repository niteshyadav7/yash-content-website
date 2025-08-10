import React, { useEffect, useRef } from "react";
import Style from "../style/productlandingright.module.scss";
import { useState } from "react";
import ProductReview from "./ProductReview";
import ProductLandingPhoto from "./ProductLandingPhoto";
import { usePathname } from "next/navigation";
import CustomShareModal from "./CustomShareModal";
import { useAppSelector } from "@/redux/hooks";
import { allAmenities } from "../utlits/amenities";
import { paymentOptions } from "@/utlits/paymentOptions";
import { serviceIconsMap } from "@/utlits/serviceIconsMap";

export interface IType {
  baseUrl: string;
  singleListingData: any;
  userTitle: any;
  getFirstParagraph: (html: string) => string;
}

const fallbackIcons: string[] = [
  "https://cdn-icons-png.flaticon.com/512/2933/2933446.png",
  "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  "https://cdn-icons-png.flaticon.com/512/1080/1080933.png",
  "https://cdn-icons-png.flaticon.com/512/1076/1076984.png",
  "https://cdn-icons-png.flaticon.com/512/1055/1055646.png",
];

const ProductLandingRight: React.FC<IType> = ({
  baseUrl,
  singleListingData,
  userTitle,
  getFirstParagraph,
}) => {
  console.log(singleListingData, "data");
  const [activeTab, setActiveTab] = useState("");
  const randomRatingRef = useRef(Number((Math.random() * 2 + 3).toFixed(1)));
  const randomReviewRef = useRef(Math.floor(Math.random() * 100 + 1));
  const [showModal, setShowModal] = useState(false);
  const states = useAppSelector((state) => state.detail.stateData?.states);
  const pathname = usePathname();
  const [cityName, setCityName] = useState("");
  const [countryName, setCountryName] = useState("");
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : pathname;
  const pageTitle =
    typeof document !== "undefined" ? document.title : "Check this out!";

  const business_hours = Array.isArray(singleListingData?.business_hours)
    ? singleListingData.business_hours
    : [];
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const now = new Date();
  const todayName = days[now.getDay()];
  const tomorrowName = days[(now.getDay() + 1) % 7];
  const todayHours = business_hours.find((d: any) => d.day === todayName);
  const tomorrowHours = business_hours.find((d: any) => d.day === tomorrowName);
  const isOpenNow = () => {
    if (!todayHours || todayHours.is_open !== "1") return false;

    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    const [startH, startM] = todayHours.start_time.split(":").map(Number);
    const [endH, endM] = todayHours.end_time.split(":").map(Number);

    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    return nowMinutes >= startMinutes && nowMinutes <= endMinutes;
  };
  const openStatus = isOpenNow() ? "Open now" : "Closed now";

  const showClaimed = Math.random() < 0.5;
  const showVerified = Math.random() < 0.5;
  const showPremium = Math.random() < 0.5;

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    const section = document.getElementById(tabId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const availableTabs = [
    singleListingData?.listing?.listing_content?.[0]?.description &&
      "Description",
    singleListingData?.listing?.listing_content?.[0]?.services && "Services",
    singleListingData?.listing?.listing_content?.[0]?.information &&
      "Information",
    "Photo",
    "Reviews",
  ].filter(Boolean);

  useEffect(() => {
    if (availableTabs.length > 0 && !activeTab) {
      setActiveTab(availableTabs[0]);
    }
  }, [availableTabs, activeTab]);

  function getFallbackIcon(service: string): string {
    const lower = service.toLowerCase();
    let charSum = 0;
    for (let i = 0; i < lower.length; i++) {
      charSum += lower.charCodeAt(i);
    }
    const index = charSum % fallbackIcons.length;
    return fallbackIcons[index];
  }
  let amenities: string[] = [];

  try {
    const listingContent = singleListingData?.listing?.listing_content;
    const amenitiesStr =
      Array.isArray(listingContent) && listingContent.length > 0
        ? listingContent[0]?.amenities
        : "[]";

    const parsed = JSON.parse(amenitiesStr || "[]");

    if (Array.isArray(parsed)) {
      amenities = parsed;
    }
  } catch (error) {
    console.error("Invalid amenities JSON", error);
  }

  const contactItem = singleListingData?.listing?.listing_content?.find(
    (item: { business_contact_number?: string }) =>
      item.business_contact_number?.trim()
  );

  const rawNumber = contactItem?.business_contact_number ?? "";
  const cleanNumber = rawNumber.replace(/[^\d+]/g, "");

  const handleCallClick = () => {
    window.location.href = `tel:${cleanNumber}`;
  };

  useEffect(() => {
    const content = singleListingData?.listing?.listing_content?.[0];
    if (!content || !states?.length) return;

    const state = states.find((s) => s.id === content.state_id);
    const city = state?.cities?.find((c) => c.id === content.city_id);
    const countryId = state?.country_id;

    setCityName(city?.name || "");
    setCountryName(
      countryId === 233
        ? "USA"
        : countryId === 91
        ? "India"
        : `Country ID: ${countryId}`
    );
  }, [singleListingData, states]);

  const content = singleListingData?.listing?.listing_content?.[0];

  const fallbackImages = [
    "/img/fallbackimage.webp",
    "/img/fallbackimage1.webp",
    "/img/fallbackimage2.webp",
    "/img/fallbackimage3.webp",
  ];

  const getRandomFallback = () =>
    fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

  const getMainImageUrl = () => {
    return singleListingData?.listing?.feature_image
      ? baseUrl + singleListingData.listing.feature_image
      : getRandomFallback();
  };

  console.log(singleListingData, "data");

  return (
    <>
      <section className={Style.details}>
        <div className={Style.imageSection}>
          <img
            src={getMainImageUrl()}
            alt="title"
            className={Style.mainImage}
            width="100%"
            height="100%"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getRandomFallback();
            }}
          />
        </div>

        <div className={Style.info}>
          <h2>
            {userTitle
              ? userTitle
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (char: string) => char.toUpperCase())
              : ""}
          </h2>

          <ul>
            {content?.address && (
              <li>
                <i className="fa-solid fa-map-marker-alt"></i> {content.address}
                {cityName && `, ${cityName}`}
                {content.zip && `, ${content.zip}`}
                {countryName && `, ${countryName}`}
              </li>
            )}
            {singleListingData?.listing?.average_rating != null &&
              singleListingData?.num_of_reviews != null && (
                <li>
                  <span className={Style.ratingBadge}>
                    {singleListingData?.listing?.average_rating &&
                    singleListingData.listing.average_rating > 0
                      ? singleListingData.listing.average_rating
                      : randomRatingRef.current}{" "}
                    <i className="fa-solid fa-star"></i>
                  </span>

                  <h2>
                    {singleListingData?.num_of_reviews &&
                    singleListingData.num_of_reviews !== 0
                      ? singleListingData.num_of_reviews
                      : randomReviewRef.current}{" "}
                    Reviews
                  </h2>

                  <div className={Style.badges}>
                    {showClaimed && (
                      <span className={`${Style.badge} ${Style.claimed}`}>
                        <i className="fas fa-user-check"></i> Claimed
                      </span>
                    )}
                    {showVerified && (
                      <span className={`${Style.badge} ${Style.verified}`}>
                        <i className="fa-solid fa-certificate"></i> Verified
                      </span>
                    )}
                    {showPremium && (
                      <span className={`${Style.badge} ${Style.premium}`}>
                        <i className="fa-solid fa-crown"></i> Premium
                      </span>
                    )}
                  </div>
                </li>
              )}

            {business_hours.length > 0 && (
              <li>
                Today: <i className="fa-regular fa-clock"></i>{" "}
                <span
                  style={{
                    color: openStatus === "Closed now" ? "red" : "green",
                  }}
                >
                  {openStatus}
                </span>
                <i style={{ minWidth: "5px" }}></i>
                {" | "} Tomorrow ({tomorrowName}):{" "}
                {tomorrowHours?.is_open === "1"
                  ? `${tomorrowHours.start_time} - ${tomorrowHours.end_time}`
                  : "Closed"}
              </li>
            )}

            <li>
              {singleListingData?.listing?.listing_content?.[0]?.website && (
                <a
                  href={
                    singleListingData.listing.listing_content[0].website.startsWith(
                      "http"
                    )
                      ? singleListingData.listing.listing_content[0].website
                      : `https://${singleListingData.listing.listing_content[0].website}`
                  }
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  title="website"
                >
                  <i className="fa-solid fa-globe"></i> Website
                </a>
              )}

              <a
                onClick={handleCallClick}
                style={{ textDecoration: "none", cursor: "pointer" }}
                title="call now"
              >
                <i className="fa-solid fa-phone"></i> Call Now
              </a>

              <div className={Style.contactButton}>
                <button
                  className={Style.share}
                  onClick={() => setShowModal(true)}
                  title="share"
                >
                  <i className="fa-solid fa-share"></i> Share
                </button>
                <CustomShareModal
                  show={showModal}
                  setShowModal={setShowModal}
                  shareUrl={shareUrl}
                  pageTitle={pageTitle}
                />
                <button className={Style.whatsapp} title="Chat With Vendor">
                  <i className="fa-brands fa-rocketchat"></i> Chat
                </button>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <div className={Style.tab}>
        <ul>
          {availableTabs.map((tab) => (
            <li
              key={tab}
              className={activeTab === tab ? Style.active : ""}
              onClick={(e) => {
                e.preventDefault();
                handleTabClick(tab);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleTabClick(tab);
                }
              }}
            >
              {tab === "Information" ? "Quick Information" : tab}
            </li>
          ))}
        </ul>
      </div>
      {singleListingData?.listing?.listing_content?.[0]?.description && (
        <div className={Style.description} id="Description">
          <h3>More About Business</h3>
          <div
            dangerouslySetInnerHTML={{
              __html: getFirstParagraph(
                singleListingData.listing.listing_content[0].description
              ),
            }}
          />
        </div>
      )}
      {((Array.isArray(amenities) && amenities.length > 0) ||
        !!singleListingData?.listing?.listing_content?.[0]?.services?.trim() ||
        ["facebook", "twitter", "linkedin"].some(
          (platform) =>
            !!singleListingData?.listing?.listing_content?.[0]?.[platform]
        ) ||
        (!!singleListingData?.listing?.listing_content?.[0]?.payment_options &&
          singleListingData?.listing?.listing_content?.[0]?.payment_options
            .trim()
            .toLowerCase() !== "null" &&
          singleListingData?.listing?.listing_content?.[0]?.payment_options.trim() !==
            "")) && (
        <div className={Style.productDetail} id="Services">
          {Array.isArray(amenities) && amenities.length > 0 && (
            <div className={Style.amenity}>
              <h2>Amenities</h2>
              <ul className={Style.detailsList}>
                {amenities.map((item: string, index: number) => {
                  const isNumeric = /^\d+$/.test(item.trim());
                  let amenity;

                  if (isNumeric) {
                    amenity = allAmenities?.[item.trim()];
                  } else {
                    const itemName = item.trim().toLowerCase();
                    amenity = Object.values(allAmenities || {}).find(
                      (opt) => opt.name.trim().toLowerCase() === itemName
                    );
                    if (!amenity) {
                      amenity = Object.values(allAmenities || {}).find((opt) =>
                        opt.name.trim().toLowerCase().includes(itemName)
                      );
                    }
                  }
                  const iconUrl =
                    amenity?.iconUrl ||
                    "https://cdn-icons-png.flaticon.com/128/565/565547.png";
                  const name = amenity?.name || item;
                  return (
                    <li key={index}>
                      <img
                        src={iconUrl}
                        alt={name}
                        onError={(e) =>
                          (e.currentTarget.src =
                            "https://cdn-icons-png.flaticon.com/128/565/565547.png")
                        }
                      />
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {typeof singleListingData?.listing?.listing_content?.[0]?.services ===
            "string" &&
            singleListingData.listing.listing_content[0].services.trim() !==
              "" && (
              <div className={Style.detailBlock}>
                <h2>Services</h2>
                <ul className={Style.detailsList}>
                  {singleListingData.listing.listing_content[0].services
                    .split(",")
                    .map((service: string, index: number) => {
                      const trimmedService = service.trim().toLowerCase();
                      const matched = Object.entries(serviceIconsMap).find(
                        ([key]) => trimmedService.includes(key.toLowerCase())
                      );
                      const icon =
                        matched?.[1]?.iconUrl || getFallbackIcon(service);
                      const name = matched?.[1]?.name || service.trim();

                      return (
                        <li key={index}>
                          <span>{name}</span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            )}
          {["facebook", "twitter", "linkedin"].some(
            (platform) =>
              !!singleListingData?.listing?.listing_content?.[0]?.[platform]
          ) && (
            <div className={Style.detailBlock}>
              <h2>Social Media</h2>
              <ul className={Style.socialLinks}>
                {[
                  {
                    platform: "Facebook",
                    url: singleListingData?.listing?.listing_content?.[0]
                      ?.facebook,
                    icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
                  },
                  {
                    platform: "Twitter",
                    url: singleListingData?.listing?.listing_content?.[0]
                      ?.twitter,
                    icon: "https://cdn-icons-png.flaticon.com/512/3256/3256013.png",
                  },
                  {
                    platform: "Linkedin",
                    url: singleListingData?.listing?.listing_content?.[0]
                      ?.linkedin,
                    icon: "https://cdn-icons-png.flaticon.com/128/3536/3536505.png",
                  },
                ]
                  .filter(
                    ({ url }) =>
                      !!url && typeof url === "string" && url.trim() !== ""
                  )
                  .map(({ platform, url, icon }) => (
                    <li key={platform}>
                      <a
                        href={url}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                      >
                        <img
                          src={icon}
                          alt={platform}
                          onError={(e) =>
                            (e.currentTarget.src = "/default-icon.png")
                          }
                        />
                        <span>{platform}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {singleListingData?.listing?.listing_content?.[0]?.payment_options &&
            typeof singleListingData.listing.listing_content[0]
              .payment_options === "string" &&
            singleListingData.listing.listing_content[0].payment_options.trim() !==
              "" &&
            singleListingData.listing.listing_content[0].payment_options
              .trim()
              .toLowerCase() !== "null" && (
              <div className={Style.detailBlock}>
                <h2>Payment Options</h2>
                <ul className={Style.detailsList}>
                  {(() => {
                    let parsedOptions: string[] = [];
                    const raw =
                      singleListingData.listing.listing_content[0].payment_options.trim();

                    try {
                      const json = JSON.parse(raw);
                      if (Array.isArray(json)) {
                        parsedOptions = json.map((x) => String(x).trim());
                      } else {
                        parsedOptions = [String(json).trim()];
                      }
                    } catch {
                      parsedOptions = raw
                        .split(",")
                        .map((item: any) => item.trim());
                    }

                    if (parsedOptions.length === 0) {
                      return <li>No payment options available</li>;
                    }

                    return parsedOptions.map((item: string, index: number) => {
                      const isNumeric = /^\d+$/.test(item);
                      let paymentOption;

                      if (isNumeric) {
                        // Match by numeric ID
                        paymentOption = paymentOptions?.[item];
                      } else {
                        const itemName = item.toLowerCase();

                        // 1. Try exact case-insensitive name match
                        paymentOption = Object.values(
                          paymentOptions || {}
                        ).find(
                          (opt) => opt.name.trim().toLowerCase() === itemName
                        );

                        // 2. If exact match fails, try fuzzy/partial match
                        if (!paymentOption) {
                          paymentOption = Object.values(
                            paymentOptions || {}
                          ).find((opt) =>
                            opt.name.trim().toLowerCase().includes(itemName)
                          );
                        }
                      }

                      const iconUrl =
                        paymentOption?.iconUrl || "/default-icon.png";
                      const name = paymentOption?.name || item;

                      return (
                        <li key={index}>
                          <img
                            src={iconUrl}
                            alt={name}
                            onError={(e) =>
                              (e.currentTarget.src = "/default-icon.png")
                            }
                          />
                          <span>{name}</span>
                        </li>
                      );
                    });
                  })()}
                </ul>
              </div>
            )}
        </div>
      )}
      {(singleListingData?.listing?.listing_content?.[0]?.meta_description?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.year_founded?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.employee_count?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.products?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.brands?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.revenue?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.associations?.trim() ||
        singleListingData?.listing?.listing_content?.[0]?.features?.trim()) && (
        <div className={Style.Information} id="Information">
          <h2>Quick Information</h2>
          <ul>
            {singleListingData.listing.listing_content[0].meta_description?.trim() && (
              <li>
                <span>Business summary</span>
                {singleListingData.listing.listing_content[0].meta_description}
              </li>
            )}
            {singleListingData.listing.listing_content[0].year_founded?.trim() && (
              <li>
                <span>Year of Establishment</span>
                {singleListingData.listing.listing_content[0].year_founded}
              </li>
            )}
            {singleListingData.listing.listing_content[0].employee_count?.trim() && (
              <li>
                <span>Total Employee</span>
                {singleListingData.listing.listing_content[0].employee_count}
              </li>
            )}
            {singleListingData.listing.listing_content[0].products?.trim() && (
              <li>
                <span>Products</span>
                {singleListingData.listing.listing_content[0].products}
              </li>
            )}
            {singleListingData.listing.listing_content[0].brands?.trim() && (
              <li>
                <span>Brands</span>
                {singleListingData.listing.listing_content[0].brands}
              </li>
            )}
            {singleListingData.listing.listing_content[0].revenue?.trim() && (
              <li>
                <span>Revenue</span>
                {singleListingData.listing.listing_content[0].revenue}
              </li>
            )}
            {singleListingData.listing.listing_content[0].associations?.trim() && (
              <li>
                <span>Associations</span>
                {singleListingData.listing.listing_content[0].associations}
              </li>
            )}
            {singleListingData.listing.listing_content[0].features?.trim() && (
              <li>
                <span>Features</span>
                {singleListingData.listing.listing_content[0].features}
              </li>
            )}
          </ul>
        </div>
      )}

      <ProductLandingPhoto
        singleListingData={singleListingData}
        baseUrl={baseUrl}
      />
      <ProductReview singleListingData={singleListingData} />
    </>
  );
};

export default ProductLandingRight;
