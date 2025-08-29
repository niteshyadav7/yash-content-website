import React from "react";
import Style from "@/styles/filterblog.module.scss";
import Link from "next/link";
import Question from "../Question";
import ListingHelperSlug from "../helperListing/ListingHelperSlug";

const FilterBlog = ({
  category,
  latestBlog,
  currentPage,
  totalPages,
  paginationButtons,
  blogsByPage,
}) => {
  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";

  const getMetaDescription = (html) => {
    return html
      ?.replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 500);
  };

  const getImageSrc = (image) => {
    if (!image) return "https://via.placeholder.com/300x200?text=Blog+Image";
    return image.startsWith("http") ? image : `${baseUrl}${image}`;
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const renderBlogsForPage = (pageNumber) => {
    const pageBlogs = blogsByPage[pageNumber] || [];
    if (!pageBlogs.length) return null;

    return (
      <React.Fragment key={pageNumber}>
        {pageBlogs.map((item) => (
          <Link key={item.id} href={`/blog/${item.slug || "default-title"}`}>
            <div className={Style.ArticleData}>
              <div className={Style.ArticleImageContainer}>
                <img
                  src={getImageSrc(item.image)}
                  alt={item.title || "Blog Image"}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/300x200?text=Blog+Image";
                  }}
                />
              </div>
              <div className={Style.ArticleText}>
                <h2>{item.title || "No Title Available"}</h2>
                <h3>{item.categoryName}</h3>
                <p className={Style.description}>
                  {getMetaDescription(item.content)}
                </p>
                {item.created_at && (
                  <time className={Style.date}>
                    Published on {formatDate(item.created_at)}
                  </time>
                )}
              </div>
            </div>
          </Link>
        ))}
        <div className={Style.fullWidthBanner}>
          <Link href={`/blog/${pageBlogs[0]?.slug || ""}`}>
            <img src="/img/raphael-ai (1).jpeg" alt="Ad Banner" />
          </Link>
        </div>
      </React.Fragment>
    );
  };

  const formattedCategoryTitle =
    category && typeof category === "string"
      ? decodeURIComponent(category)
          .replace(/-/g, " ")
          .replace(/&/g, "and")
          .replace(/\b\w/g, (char) => char.toUpperCase())
      : "Browse Listings";

  // Convert formattedCategoryTitle to slug
  const formattedCategorySlug = formattedCategoryTitle
    .toLowerCase()
    .replace(/\s+/g, "-") // spaces to hyphens
    .replace(/&/g, "and") // & to 'and'
    .replace(/[^\w-]+/g, ""); // remove special chars

  return (
    <>
      <div className={Style.container}>
        <div className={Style.blogGround}>
          <div className={Style.wrapper}>
            <div className={Style.breadcrumb}>
              <Link href="/">Home</Link>
              <span> › </span>
              <Link href="/blog">Blog</Link>
              <span> › </span>
              <span>{formattedCategoryTitle}</span>
            </div>

            <div className={Style.title}>
              <h1>Explore Top {formattedCategoryTitle}</h1>
            </div>

            {latestBlog && (
              <div className={`${Style.latestBlog} ${Style.animateSlideUp}`}>
                <Link
                  href={`/blog/${encodeURIComponent(
                    latestBlog.slug || "default-title"
                  )}`}
                >
                  <div className={Style.ArticleData}>
                    <div className={Style.ArticleImageContainer}>
                      <img
                        src={getImageSrc(latestBlog.image)}
                        alt={latestBlog.title || "Blog Image"}
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/300x200?text=Blog+Image";
                        }}
                      />
                    </div>
                    <div className={Style.ArticleText}>
                      <h2>
                        {latestBlog?.title?.trim()
                          ? latestBlog.title
                          : category
                          ? `Top Blogs in ${decodeURIComponent(
                              category
                            ).replace(/-/g, " ")}`
                          : "Latest Blog from Our Experts"}
                      </h2>

                      <p className={Style.description}>
                        {getMetaDescription(latestBlog.content)}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className={Style.wrapper}>
          <div className={Style.Article}>{renderBlogsForPage(currentPage)}</div>

          {totalPages > 1 && (
            <div className={Style.pagination}>
              {currentPage > 1 && (
                <Link
                  href={`/blog/category/${encodeURIComponent(category)}${
                    currentPage - 1 === 1 ? "" : `?page=${currentPage - 1}`
                  }`}
                  className={Style.paginationBtn}
                >
                  &laquo; Prev
                </Link>
              )}

              {paginationButtons.map((btn, index) =>
                btn === "..." ? (
                  <span key={index}>...</span>
                ) : (
                  <Link
                    key={index}
                    href={`/blog/category/${encodeURIComponent(category)}${
                      btn === 1 ? "" : `?page=${btn}`
                    }`}
                    className={`${Style.paginationBtn} ${
                      btn === currentPage ? Style.activePage : ""
                    }`}
                    aria-current={btn === currentPage ? "page" : undefined}
                  >
                    {btn}
                  </Link>
                )
              )}

              {currentPage < totalPages && (
                <Link
                  href={`/blog/category/${encodeURIComponent(category)}?page=${
                    currentPage + 1
                  }`}
                  className={Style.paginationBtn}
                >
                  Next &raquo;
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Pass slug to ListingHelperSlug */}
        <div className="mt-10">
          <ListingHelperSlug slug={formattedCategorySlug} />
        </div>
        <Question />
      </div>
    </>
  );
};

export default FilterBlog;
