import React from "react";
import Style from "@/styles/bloglanding.module.scss";
import BlogLandingLeft from "./BlogLandingLeft";
// import BlogLandingRight from "./BlogLandingRight";
// import LatestListing from "../component/LatestListing";
// import Question from "../component/Question";
import Link from "next/link";

const BlogLanding = ({ blogData, slug }) => {
  const { details, categories, recent_blogs } = blogData;

  return (
    <>
      <div className={Style.container}>
        <div className={Style.wrapper}>
          <div className={Style.breadcrumb}>
            <Link href="/">Home</Link>
            <span> › </span>
            <Link href="/blog">Blog</Link>
            {details?.title && (
              <>
                <span> › </span>
                <span aria-current="page">{details.title}</span>
              </>
            )}
          </div>
        </div>

        <div className={Style.wrapper}>
          <div className={Style.divide}>
            <BlogLandingLeft details={details} userTitle={slug} />
            {/* <BlogLandingRight
              categories={categories}
              recent_blogs={recent_blogs}
              details={details}
            /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogLanding;
