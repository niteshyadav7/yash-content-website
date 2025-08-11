import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import axios from "axios";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { useRouter } from "next/router";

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

const FeaturedCarousel = ({ cityId }) => {
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://backend.onedialusa.com/api/listings"
      );
      const listings = res?.data?.listings || [];
      const filtered = listings.filter((item) => item.city_id === cityId);

      setFilteredListings(filtered);
    } catch (error) {
      console.error("Failed to fetch listings:", error);
    } finally {
      setLoading(false); // data fetching done
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  console.log(filteredListings);

  if (loading) {
    return (
      <div className="h-[400px] bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            Loading listing carousel information...
          </p>
        </div>
      </div>
    );
  }

  if (filteredListings.length === 0) {
    return (
      <div className="w-full px-4 py-6 text-center">
        <p>No featured listings available.</p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-6">
      <h2 className="text-xl font-bold text-center mb-4 text-[#000000]">
        The Featured Listings
      </h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
      >
        {filteredListings.map((listing, idx) => (
          <SwiperSlide key={idx}>
            <Link href={"/listings/" + listing.slug}>
              <div
                className="relative w-full h-80 rounded-xl overflow-hidden cursor-pointer group shadow-lg bg-cover bg-center transition-transform duration-500 ease-in-out transform hover:scale-[1.02]"
                style={{
                  backgroundImage: `url(${img_data + listing?.feature_image})`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10"></div>

                <div className="absolute top-3 left-2 z-20 flex gap-56">
                  <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                    <i className="fas fa-crown mr-1"></i> Premium
                  </span>
                  <span className="bg-yellow-400 text-white text-xs px-2 py-1 rounded-full">
                    <i className="fas fa-check-circle mr-1"></i> Verified
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white">
                  <h3 className="text-lg font-bold truncate">
                    {listing.title}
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
    </div>
  );
};

export default FeaturedCarousel;
