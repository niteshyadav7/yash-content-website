import React, { useState, useMemo } from "react";
import Style from "@/styles/blog.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";

const Blog = ({ blogs, totalPages, currentPage, categories }) => {
  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";
  const router = useRouter();
  // console.log(categories);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const visibleCategories = showAllCategories
    ? categories
    : categories.slice(0, 19);

  const goToPage = (page) => {
    const url = page === 1 ? "/blog" : `/blog?page=${page}`;
    router.push(url).then(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const paginationButtons = useMemo(() => {
    const buttons = [];
    const max = 5;
    const half = Math.floor(max / 2);
    let start = Math.max(currentPage - half, 1);
    let end = Math.min(currentPage + half, totalPages);

    if (end - start < max - 1) {
      if (start > 1) end = Math.min(start + max - 1, totalPages);
      else start = Math.max(end - max + 1, 1);
    }

    if (start > 1) buttons.push(1, "...");
    for (let i = start; i <= end; i++) buttons.push(i);
    if (end < totalPages) buttons.push("...", totalPages);

    return buttons;
  }, [currentPage, totalPages]);

  const getImageSrc = (image) =>
    image.startsWith("http") ? image : `${baseUrl}${image}`;

  const extractPTags = (htmlString) => {
    if (!htmlString) return "";

    const match = htmlString.match(/<p>(.*?)<\/p>/i);
    if (match && match[1]) {
      return match[1].replace(/<[^>]*>?/gm, "").slice(0, 150);
    }

    return "";
  };

  const chunkArray = (array, size) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };

  return (
    <>
      <div className={Style.container}>
        <div className={Style.blogGround}>
          <div className={Style.wrapper}>
            <div className={Style.breadcrumb}>
              <Link href="/">Home</Link> <span> › </span> <span>Blog</span>
            </div>
          </div>
        </div>

        <div className={Style.wrapper}>
          <h1 className={Style.title}>All Blogs</h1>
          <div className={Style.categories}>
            <ul>
              {visibleCategories.map((item, idx) => (
                <li key={idx || item.slug}>
                  <Link href={`/blog/category/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
              {categories.length > 19 && (
                <li>
                  <button
                    className={Style.showMoreButton}
                    onClick={() => setShowAllCategories((prev) => !prev)}
                  >
                    {showAllCategories ? "Show Less" : "Show More"}
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div className={Style.Article}>
            {blogs.length ? (
              chunkArray(blogs, 6).map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                  <div className={Style.BlogDetail}>
                    {group.slice(0, 3).map((item) => (
                      <Link
                        key={item.id}
                        href={`/blog/${encodeURIComponent(item.slug)}`}
                        className={Style.articleLink}
                      >
                        <div className={Style.ArticleData}>
                          <div className={Style.ArticleImageContainer}>
                            <img
                              src={getImageSrc(item.image)}
                              alt={item.title}
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/300x200?text=Blog+Image";
                              }}
                            />
                          </div>
                          <div className={Style.ArticleText}>
                            <h2>{item.title}</h2>
                            <h3>{item.categoryName}</h3>
                            <p className={Style.description}>
                              {extractPTags(item.content)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className={Style.BlogDetail}>
                    {group.slice(3, 6).map((item) => (
                      <Link
                        key={item.id}
                        href={`/blog/${encodeURIComponent(item.slug)}`}
                        className={Style.articleLink}
                      >
                        <div className={Style.ArticleData}>
                          <div className={Style.ArticleImageContainer}>
                            <img
                              src={getImageSrc(item.image)}
                              alt={item.title}
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/300x200?text=Blog+Image";
                              }}
                            />
                          </div>
                          <div className={Style.ArticleText}>
                            <h2>{item.title}</h2>
                            <h3>{item.categoryName}</h3>
                            <p className={Style.description}>
                              {extractPTags(item.content)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className={Style.fullWidthBanner}>
                    <a href="#">
                      <img
                        src="/img/bussiness_banner1.avif"
                        alt="Advertisement"
                      />
                    </a>
                  </div>
                </React.Fragment>
              ))
            ) : (
              <p>No blogs available.</p>
            )}
          </div>

          {totalPages > 1 && (
            <div className={Style.pagination}>
              {currentPage > 1 && (
                <button onClick={() => goToPage(currentPage - 1)}>
                  &laquo; Prev
                </button>
              )}
              {paginationButtons.map((btn, idx) => {
                if (btn === "...") {
                  return <span key={idx}>...</span>;
                }

                const page = Number(btn);
                const isActive = page === currentPage;
                const displayText = btn;

                return (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={isActive ? Style.activePage : ""}
                  >
                    {displayText}
                  </button>
                );
              })}

              {currentPage < totalPages && (
                <button onClick={() => goToPage(currentPage + 1)}>
                  Next &raquo;
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Blog;
