"use client";

import React, { useEffect, useState, useRef } from "react";
import Style from "@/styles/productreview.module.scss";

const ProductReview = () => {
  const reviewsData = [
    {
      id: "rev1",
      userId: "user1",
      name: "Emma Johnson",
      date: "2024-05-30",
      rating: 4,
      serviceRating: 5,
      review:
        "Listing our business on One Dial was the best decision we made this quarter. Within a week, we started getting calls from real customers.",
      helpful: 41,
      profileImage: "https://randomuser.me/api/portraits/men/10.jpg",
      tags: ["KeywordVisibility", "EasySetup"],
    },
    {
      id: "rev2",
      userId: "user2",
      name: "Liam Smith",
      date: "2024-05-28",
      rating: 5,
      serviceRating: 4,
      review:
        "I tried other directories, but One Dial gave us the most visibility. The free listing itself brought in new inquiries.",
      helpful: 49,
      profileImage: "https://randomuser.me/api/portraits/women/11.jpg",
      tags: ["KeywordVisibility", "HighVisibility"],
    },
    {
      id: "rev3",
      userId: "user3",
      name: "Olivia Brown",
      date: "2024-05-26",
      rating: 4,
      serviceRating: 5,
      review:
        "Super easy to set up and navigate. Our profile looks professional, and we’ve already seen a boost in local traffic.",
      helpful: 45,
      profileImage: "https://randomuser.me/api/portraits/men/12.jpg",
      tags: ["LocalSEO", "SEOBoost"],
    },
    {
      id: "rev4",
      userId: "user4",
      name: "Noah Taylor",
      date: "2024-05-24",
      rating: 4,
      serviceRating: 5,
      review:
        "What I love about One Dial is the added marketing value. It helps with local SEO, credibility, and online presence.",
      helpful: 26,
      profileImage: "https://randomuser.me/api/portraits/women/13.jpg",
      tags: ["KeywordVisibility", "ProfessionalLook"],
    },
    {
      id: "rev5",
      userId: "user5",
      name: "Ava Anderson",
      date: "2024-05-22",
      rating: 4,
      serviceRating: 4,
      review:
        "We signed up for a sponsored listing and saw a noticeable spike in calls and form submissions.",
      helpful: 48,
      profileImage: "https://randomuser.me/api/portraits/men/14.jpg",
      tags: ["SponsoredListing", "IncreasedTraffic"],
    },
    {
      id: "rev6",
      userId: "user6",
      name: "Elijah Thomas",
      date: "2024-05-20",
      rating: 5,
      serviceRating: 5,
      review:
        "One Dial made the listing process incredibly smooth. Within minutes, our business was live and discoverable across the USA.",
      helpful: 33,
      profileImage: "https://randomuser.me/api/portraits/women/15.jpg",
      tags: ["EasySetup", "RealCustomers"],
    },
    {
      id: "rev7",
      userId: "user7",
      name: "Sophia Jackson",
      date: "2024-05-18",
      rating: 5,
      serviceRating: 4,
      review:
        "As a small business, we needed affordable exposure — and One Dial delivered.",
      helpful: 39,
      profileImage: "https://randomuser.me/api/portraits/men/16.jpg",
      tags: ["LocalSEO", "HighVisibility"],
    },
    {
      id: "rev8",
      userId: "user8",
      name: "Lucas White",
      date: "2024-05-16",
      rating: 4,
      serviceRating: 5,
      review:
        "I appreciate how One Dial integrates marketing services along with the listing. Our reputation and visibility have both improved.",
      helpful: 35,
      profileImage: "https://randomuser.me/api/portraits/women/17.jpg",
      tags: ["ProfessionalLook", "SEOBoost"],
    },
    {
      id: "rev9",
      userId: "user9",
      name: "Isabella Harris",
      date: "2024-05-14",
      rating: 5,
      serviceRating: 5,
      review:
        "We saw results within the first month! Our One Dial listing is now a major part of our digital strategy.",
      helpful: 46,
      profileImage: "https://randomuser.me/api/portraits/men/18.jpg",
      tags: ["FastResults", "TrustedDirectory"],
    },
    {
      id: "rev10",
      userId: "user10",
      name: "Mason Martin",
      date: "2024-05-12",
      rating: 5,
      serviceRating: 5,
      review:
        "Highly professional directory with real, verified listings. We’ve received genuine inquiries — not spam.",
      helpful: 38,
      profileImage: "https://randomuser.me/api/portraits/women/19.jpg",
      tags: ["TrustedDirectory", "RealCustomers"],
    },
  ];

  const [activeTab, setActiveTab] = useState(null);
  const [data, setData] = useState([]);
  const [helpfulReviews, setHelpfulReviews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationClicked, setPaginationClicked] = useState(false);
  const reviewsPerPage = 5;

  const reviewSectionRef = useRef(null);

  const shuffleArray = (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  useEffect(() => {
    setData(shuffleArray(reviewsData));
  }, []);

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
    }
    return data;
  })();

  const averageRating = data.length
    ? data.reduce((sum, r) => sum + r.rating, 0) / data.length
    : 0;

  const totalPages = Math.ceil(sortedReviews.length / reviewsPerPage);
  const currentReviews = sortedReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage
  );

  const canMarkHelpful = (reviewId) => !helpfulReviews.includes(reviewId);

  const handleHelpfulClick = (reviewId) => {
    if (canMarkHelpful(reviewId)) {
      setHelpfulReviews((prev) => [...prev, reviewId]);
    }
  };

  const renderStars = (count) => (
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
    <section className={Style.reviewSection} ref={reviewSectionRef}>
      <div className={Style.top}>
        <h2>Customer Reviews</h2>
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
                src={review.profileImage}
                alt={review.name}
                className={Style.profileImage}
                width={50}
                height={50}
              />
              <div>
                <h3>{review.name}</h3>
                <time dateTime={review.date} className={Style.reviewDate}>
                  {new Date(review.date).toLocaleDateString()}
                </time>
              </div>
            </header>

            <div className={Style.reviewRatings}>
              <p>
                <strong>Overall:</strong> {renderStars(review.rating)}
              </p>
              <p className={Style.reviewText}>{review.review}</p>
              <div className={Style.reviewTags}>
                {review.tags?.map((tag, index) => (
                  <span key={index} className={Style.tag}>
                    <i className="fa-solid fa-check-circle" /> {tag}
                  </span>
                ))}
              </div>
            </div>

            <footer className={Style.reviewActions}>
              <button
                onClick={() => handleHelpfulClick(review.id)}
                disabled={!canMarkHelpful(review.id)}
              >
                Helpful (
                {review.helpful + (helpfulReviews.includes(review.id) ? 1 : 0)}{" "}
                )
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
