import React from "react";
import Style from "@/styles/productlandingright.module.scss";
import { Link } from "lucide-react";

const ProductRight = () => {
  return (
    <div className="w-full lg:w-80 flex-shrink-0 mx-auto lg:mx-0">
      {/* Claim Listing Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24 shadow-sm mb-5 w-full lg:max-w-xs mx-auto flex flex-col items-center text-center">
        <h2 className="text-lg font-semibold leading-tight mb-4">
          Manage your <br />
          <b className="font-bold">free</b> listing
        </h2>

        <div className="w-36 h-36 mb-4 rounded-full overflow-hidden border border-gray-200">
          <img
            src="https://i3.ypcdn.com/ypu/images/srp-claim-banner.png?a0b7a33"
            alt="Business management"
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-gray-600 text-sm mb-6">
          Update your business information in a few steps.
        </p>

        <Link href="#">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors">
            Claim Your Listing
          </button>
        </Link>
      </div>

      {/* Banner Images */}
      {[
        "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/travel-ads-design-template-3cc8c79f504ffbd707697e72b7821ef2_screen.jpg?ts=1707837394",
        "https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_300,h_250/https://themillbrooktimes.ca/wp-content/uploads/2013/11/Screen-Shot-2016-01-22-at-3.01.43-PM.png",
        "https://www.creatopy.com/blog/wp-content/uploads/2019/09/online-banking-travel-financial-service-ad-424x600.jpg",
        "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/business-marketing-ads-design-template-5b0a01d1712c34a42c9f6d6c45c8986e_screen.jpg?ts=1650617472",
      ].map((src, idx) => (
        <div
          key={idx}
          className={`mb-5 w-full lg:w-auto lg:max-w-xs mx-auto ${Style.rightBannerImage}`}
        >
          <img
            src={src}
            alt={`Banner ${idx + 1}`}
            loading="lazy"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      ))}
    </div>
  );
};

export default ProductRight;
