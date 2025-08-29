"use client";

import Image from "next/image";
import Style from "@/styles/productbanner.module.scss";

const ProductBanner = () => {
  return (
  
      <div className={Style.banner}>
        <div className={Style.leftcontent}>
          <h2>Get Started One Dial Advantage</h2>
          <p>Find the right professional for your next project!</p>
          <div className={Style.bannerImage}>
            <span>
              <Image
                src="https://i3.ypcdn.com/ypu/images/svgs/you-icons/you-icon-1.svg?496f2a9"
                alt="Icon 1"
                width={50}
                height={50}
                priority={false}
              />
            </span>
            <span>
              <Image
                src="https://i4.ypcdn.com/ypu/images/svgs/you-icons/you-icon-2.svg?496f2a9"
                alt="Icon 2"
                width={50}
                height={50}
              />
            </span>
            <span>
              <Image
                src="https://i2.ypcdn.com/ypu/images/svgs/you-icons/you-icon-3.svg?496f2a9"
                alt="Icon 3"
                width={50}
                height={50}
              />
            </span>
            <span>
              <Image
                src="https://i3.ypcdn.com/ypu/images/svgs/you-icons/you-icon-4.svg?496f2a9"
                alt="Icon 4"
                width={50}
                height={50}
              />
            </span>
          </div>
        </div>
        <div className={Style.rightcontent}>
          <button>Get Started</button>
        </div>
    </div>
  );
};

export default ProductBanner;
