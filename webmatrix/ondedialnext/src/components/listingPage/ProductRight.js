import React from "react";
import Style from "@/styles/productlandingright.module.scss";
import { Link } from "lucide-react";

const ProductRight = () => {
  return (
    <div className="w-full lg:w-80 flex-shrink-0">
      <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24 max-w-xs text-center shadow-sm">
        <h2 className="text-lg font-semibold leading-tight mb-4">
          Manage your <br />
          <b className="font-bold">free</b> listing
        </h2>

        <div className="w-36 h-36 mx-auto mb-4 rounded-full overflow-hidden border border-gray-200">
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
      <div className={Style.rightBannerImage}>
        <img
          src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/travel-ads-design-template-3cc8c79f504ffbd707697e72b7821ef2_screen.jpg?ts=1707837394"
          alt="Travel"
          loading="lazy"
          width={"100%"}
          height={"100%"}
        />
      </div>
      <div className={Style.rightBannerImage}>
        <img
          src="https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_300,h_250/https://themillbrooktimes.ca/wp-content/uploads/2013/11/Screen-Shot-2016-01-22-at-3.01.43-PM.png"
          alt="Glossy"
          loading="lazy"
          width={"100%"}
          height={"100%"}
        />
      </div>
      <div className={Style.rightBannerImage}>
        <img
          src="https://www.creatopy.com/blog/wp-content/uploads/2019/09/online-banking-travel-financial-service-ad-424x600.jpg"
          alt="Online"
          loading="lazy"
          width={"100%"}
          height={"100%"}
        />
      </div>
      <div className={Style.rightBannerImage}>
        <img
          src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/business-marketing-ads-design-template-5b0a01d1712c34a42c9f6d6c45c8986e_screen.jpg?ts=1650617472"
          alt="Bussiness"
          loading="lazy"
          width={"100%"}
          height={"100%"}
        />
      </div>
    </div>
  );
};

export default ProductRight;
