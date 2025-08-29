"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { convertToTitle } from "@/utils";

const img_data = "https://backend.onedialusa.com/assets/img/listing/";

// Simple in-memory cache
let cache = {};
const CACHE_TTL = 60 * 30 * 1000; // 30 minutes

// Rating stars
const RatingStars = ({ rating }) => (
  <div className="flex text-yellow-400 text-sm">
    {[...Array(5)].map((_, i) => (
      <i
        key={i}
        className={`fas fa-star${i < rating ? "" : "-half-alt"} ${
          i + 1 > rating ? "text-gray-300" : ""
        }`}
      />
    ))}
  </div>
);

const ListingHelperSlug = ({ cityId = 6267, slug = null }) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Convert slug to uppercase words for display
  const formattedSlug = slug
    ? slug.replace(/-/g, " ").toUpperCase()
    : "ALL CATEGORIES";

  useEffect(() => {
    const fetchListings = async () => {
      const now = Date.now();
      if (cache.listings && now - cache.listings.timestamp < CACHE_TTL) {
        const filtered = filterListings(cache.listings.data, cityId, slug);
        setListings(
          filtered.length ? filtered : cache.listings.data.slice(0, 20)
        );
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("https://backend.onedialusa.com/api/listings", {
          headers: { Connection: "keep-alive" },
        });
        const data = await res.json();

        const filteredListings = (data?.listings || [])
          .filter((item) => item.city_id === cityId)
          .map(({ slug, title, feature_image, address }) => ({
            slug,
            title,
            feature_image,
            address,
          }));

        const uniqueListings = Array.from(
          new Map(filteredListings.map((item) => [item.slug, item])).values()
        );

        cache.listings = { timestamp: now, data: uniqueListings };

        const filtered = filterListings(uniqueListings, cityId, slug);
        setListings(filtered.length ? filtered : uniqueListings.slice(0, 20));
      } catch (err) {
        console.error("❌ Failed to fetch listings:", err);
        setListings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [cityId, slug]);

  const filterListings = (listings, cityId, slug) => {
    if (!slug) return listings;
    return listings.filter((item) => item.slug === slug);
  };

  if (loading) {
    return <div className="text-center py-6">Loading listings...</div>;
  }

  if (!listings.length) {
    return <div className="text-center py-6">No listings available.</div>;
  }

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <h2 className="text-[28px] text-black font-semibold text-center mb-4">
        Top Listing of {formattedSlug}
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 15 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 25 },
        }}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
      >
        {listings.map((listing, idx) => (
          <SwiperSlide key={idx}>
            <Link href={`/listings/${encodeURIComponent(listing.slug)}`}>
              <div
                className="relative rounded overflow-hidden cursor-pointer group w-full aspect-[16/10]"
                style={{
                  boxShadow:
                    "0 6px 15px rgba(0, 0, 0, 0.2), 0 4px 8px rgba(0, 0, 0, 0.15)",
                }}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${img_data + listing.feature_image})`,
                  }}
                ></div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10"></div>

                {/* Badges */}
                <div className="absolute top-3 left-2 z-20 flex gap-4 justify-between w-full pr-4">
                  <span className="bg-blue-600 text-white text-xs px-1 rounded-sm">
                    <i className="fas fa-crown mr-1"></i> Premium
                  </span>
                  <span className="bg-yellow-400 text-white text-xs px-1 rounded-sm">
                    <i className="fas fa-check-circle mr-1"></i> Verified
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white">
                  <h3 className="text-lg font-bold truncate">
                    {convertToTitle(listing.title)}
                  </h3>
                  <p className="text-sm truncate">{listing.address}</p>
                  <div className="flex justify-between items-center mt-2">
                    <div className="text-sm text-pink-300">
                      <i className="fas fa-building mr-1"></i> Real Estate
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-600 border border-blue-600 text-white font-bold text-sm px-2 py-1 rounded">
                        4
                      </span>
                      <div className="flex flex-col">
                        <RatingStars rating={4} />
                        <span className="text-xs text-gray-200">
                          40 Reviews
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrow styling */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          width: 36px;
          height: 36px;
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 20px !important;
          color: #ffa500 !important; /* orange */
        }
      `}</style>
    </div>
  );
};

export default ListingHelperSlug;
