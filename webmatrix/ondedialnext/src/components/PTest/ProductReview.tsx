import React, { useEffect, useState, useRef } from "react";
import Style from "../style/productreview.module.scss";

interface Review {
  id: string;
  userId: string;
  name: string;
  date: string;
  rating: number;
  serviceRating: number;
  review: string;
  helpful: number;
  profileImage?: string;
  tags: any;
}

interface User {
  id: string;
  name: string;
}

interface ProductReviewProps {
  reviews?: Review[];
  id?: string;
  singleListingData?: any;
  currentUser?: User | null;
}

const ProductReview: React.FC<ProductReviewProps> = ({
  reviews,
  id,
  singleListingData,
  currentUser = null,
}) => {
  const [activeTab, setActiveTab] = useState<
    "mostRecent" | "highestRated" | null
  >(null);
  const [data, setData] = useState<Review[]>([]);
  const [helpfulReviews, setHelpfulReviews] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationClicked, setPaginationClicked] = useState(false);
  const reviewsPerPage = 10;

  const reviewSectionRef = useRef<HTMLElement>(null);

  const shuffleArray = (arr: Review[]) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  useEffect(() => {
    const processData = (value: Review[]) => {
      const shuffled = shuffleArray(value);
      setData(shuffled);
    };

    if (reviews && reviews.length > 0) {
      processData(reviews);
    } else {
      fetch("/data/reviews.json")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch reviews");
          return res.json();
        })
        .then(processData)
        .catch((err) => console.error("Error loading reviews.json:", err));
    }
  }, [id, reviews]);

  useEffect(() => {
    if (paginationClicked && reviewSectionRef.current) {
      reviewSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setPaginationClicked(false);
    }
  }, [currentPage, paginationClicked]);

  const sortedReviews = (() => {
    if (activeTab === "highestRated") {
      return [...data].sort((a, b) => b.rating - a.rating);
    } else if (activeTab === "mostRecent") {
      return [...data].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    } else {
      return data;
    }
  })();

  const averageRating = data.length
    ? data.reduce((sum, r) => sum + r.rating, 0) / data.length
    : 0;

  const totalPages = Math.ceil(sortedReviews.length / reviewsPerPage);
  const indexOfLast = currentPage * reviewsPerPage;
  const indexOfFirst = indexOfLast - reviewsPerPage;
  const currentReviews = sortedReviews.slice(indexOfFirst, indexOfLast);

  const canMarkHelpful = (reviewId: string) =>
    currentUser && !helpfulReviews.includes(reviewId);

  const handleHelpfulClick = (reviewId: string) => {
    if (canMarkHelpful(reviewId)) {
      setHelpfulReviews((prev) => [...prev, reviewId]);
    }
  };

  const handleWriteReviewClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const slug = singleListingData?.listing?.listing_content?.[0]?.slug;
    window.location.href = slug ? `/product/review/${slug}` : "/product/review";
  };

  const renderStars = (count: number) => (
    <span className={Style.starRating}>
      {Array.from({ length: 5 }, (_, i) => (
        <i
          key={i}
          className={`fa-star ${i < count ? "fas" : "far"}`}
          style={{ color: i < count ? "#f39c12" : "#ccc", marginRight: 2 }}
        />
      ))}
    </span>
  );

  const renderPagination = () => {
    const buttons = [];

    if (currentPage > 1) {
      buttons.push(
        <button
          key="prev"
          onClick={() => {
            setCurrentPage((p) => p - 1);
            setPaginationClicked(true);
          }}
        >
          Previous
        </button>
      );
    }

    for (let i = 1; i <= totalPages; i++) {
      if (
        i <= 3 ||
        i === totalPages ||
        i === currentPage ||
        i === currentPage - 1 ||
        i === currentPage + 1
      ) {
        buttons.push(
          <button
            key={i}
            onClick={() => {
              setCurrentPage(i);
              setPaginationClicked(true);
            }}
            className={currentPage === i ? Style.activePage : ""}
          >
            {i}
          </button>
        );
      } else if (
        i > 3 &&
        i < totalPages - 1 &&
        i !== currentPage - 1 &&
        i !== currentPage + 1
      ) {
        if (buttons[buttons.length - 1]?.key !== `ellipsis-${i}`) {
          buttons.push(<span key={`ellipsis-${i}`}>...</span>);
        }
      }
    }

    if (currentPage < totalPages) {
      buttons.push(
        <button
          key="next"
          onClick={() => {
            setCurrentPage((p) => p + 1);
            setPaginationClicked(true);
          }}
        >
          Next
        </button>
      );
    }

    return <div className={Style.pagination}>{buttons}</div>;
  };

  return (
    <section className={Style.reviewSection} ref={reviewSectionRef} id="Reviews">
      <div className={Style.top}>
        <h2>Customer Reviews</h2>
        <a
          href="/product/review"
          onClick={handleWriteReviewClick}
          className={Style.writeReviewLink}
        >
          Write a Review
        </a>
      </div>

      <div className={Style.reviewSummary}>
        <div className={Style.avgRating}>
          <strong>
            {averageRating.toFixed(1)} <i className="fa-solid fa-star" />
          </strong>
          <span className={Style.outOf}>out of 5</span>
        </div>
        <div className={Style.totalReviews}>{data.length} Reviews</div>
        <p className={Style.reviewCaption}>
          Based on verified customer feedback
        </p>

        <div className={Style.ratingBreakdown}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = data.filter((r) => r.rating === star).length;
            const percentage = data.length
              ? ((count / data.length) * 100).toFixed(0)
              : "0";
            return (
              <div key={star} className={Style.starRow}>
                <span>{star} ★</span>
                <div className={Style.progressBar}>
                  <div
                    className={Style.filledBar}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={Style.tabs}>
        <button
          className={activeTab === "mostRecent" ? Style.active : ""}
          onClick={() => setActiveTab("mostRecent")}
        >
          Most Recent
        </button>
        <button
          className={activeTab === "highestRated" ? Style.active : ""}
          onClick={() => setActiveTab("highestRated")}
        >
          Highest Rated
        </button>
      </div>

      <div className={Style.reviewList}>
        {currentReviews.map((review) => (
          <article key={review.id} className={Style.reviewCard}>
            <header className={Style.reviewHeader}>
              <img
                src={
                  review.profileImage ||
                  "https://via.placeholder.com/50?text=User"
                }
                alt={`${review.name}'s profile`}
                className={Style.profileImage}
                width={50}
                height={50}
              />
              <div>
                <h3>{review.name}</h3>
                <time dateTime={review.date} className={Style.reviewDate}>
                  {new Date(review.date).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
            </header>

            <div className={Style.reviewRatings}>
              <p>
                <strong>Overall:</strong> {renderStars(review.rating)}
              </p>
              <p className={Style.reviewText}>{review.review}</p>
              <div className={Style.reviewTags}>
                {review.tags?.map((tag: any, index: number) => (
                  <span key={index} className={Style.tag}>
                    <i className="fa-solid fa-check-circle" /> {tag}
                  </span>
                ))}
              </div>
            </div>

            <footer className={Style.reviewActions}>
              <button
                className={Style.helpfulButton}
                onClick={() => handleHelpfulClick(review.id)}
                disabled={!canMarkHelpful(review.id)}
              >
                Helpful (
                {review.helpful + (helpfulReviews.includes(review.id) ? 1 : 0)})
              </button>
              <button
                onClick={() => alert(`Open comment box for ${review.name}`)}
              >
                Comment
              </button>
              <button onClick={() => alert(`Share ${review.name}'s review`)}>
                Share
              </button>
            </footer>
          </article>
        ))}
      </div>

      {renderPagination()}
    </section>
  );
};

export default ProductReview;
