import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { convertToTitle } from "@/utils";

const img_data = "https://backend.onedialusa.com/assets/img/listing/";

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

const FeaturedCarousel = ({ featuredListings = [] }) => {
  if (!featuredListings.length) {
    return (
      <div className="w-full px-4 py-6 text-center">
        <p>No featured listings available.</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <h2 className="text-3xl font-bold text-center mb-4 text-[#000000]">
        The Featured Listings
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={25} // ⬅️ more gap between cards
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
      >
        {featuredListings.map((listing, idx) => (
          <SwiperSlide key={idx}>
            <Link href={`/listings/${encodeURIComponent(listing.slug)}`}>
              <div
                className="relative rounded overflow-hidden cursor-pointer group w-full aspect-[16/10]"
                sstyle={{
                  boxShadow:
                    "0 6px 15px rgba(0, 0, 0, 0.2), 0 4px 8px rgba(0, 0, 0, 0.15)",
                }}
              >
                {/* Background image (only this animates) */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${
                      img_data + listing?.feature_image
                    })`,
                  }}
                ></div>

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10"></div>

                {/* Top badges */}
                <div className="absolute top-3 left-2 z-20 flex gap-4 justify-between w-full pr-4">
                  <span className="bg-blue-600 text-white text-xs px-1 rounded-sm">
                    <i className="fas fa-crown mr-1"></i> Premium
                  </span>
                  <span className="bg-yellow-400 text-white text-xs px-1 rounded-sm">
                    <i className="fas fa-check-circle mr-1"></i>
                    <span> Verified</span>
                  </span>
                </div>

                {/* Bottom content */}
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

      {/* 👇 Only arrow icons colored orange */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          width: 36px;
          height: 36px;
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 20px !important;
          color: #ffa500 !important; /* orange-500 */
        }
      `}</style>
    </div>
  );
};

export default FeaturedCarousel;
