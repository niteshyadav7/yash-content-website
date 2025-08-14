import React from "react";
import Style from "@/styles/categoryright.module.scss";
import Link from "next/link";
import Image from "next/image";

const PostBannerImg = "/img/post_banner.avif";
const BussinessBannerImg = "/img/bussiness_banner.avif";
const BussinessBanner1Img = "/img/bussiness_banner1.avif";

const CategoryRight = () => {
  return (
    <div className={Style.rightAside}>
      <div className={Style.loginBox}>
        <h2>Access exclusive insights by logging in</h2>
        <Link href="/user/login">
          <button>Login</button>
        </Link>
      </div>

      <div className={Style.banner}>
        <Link href="#">
          <Image src={PostBannerImg} alt="banner" width={500} height={300} />
        </Link>
      </div>

      <div className={Style.banner}>
        <Image src={BussinessBannerImg} alt="banner" width={500} height={300} />
      </div>

      <div className={Style.banner}>
        <Image
          src={BussinessBanner1Img}
          alt="banner"
          width={500}
          height={300}
        />
      </div>
    </div>
  );
};

export default CategoryRight;
