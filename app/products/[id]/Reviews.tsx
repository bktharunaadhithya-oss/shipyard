
"use client";

import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Alex Morgan",
    rating: 5,
    title: "Excellent quality",
    comment:
      "The quality is impressive. The design feels premium and it works exactly as expected.",
  },
  {
    id: 2,
    name: "Jamie Lee",
    rating: 4,
    title: "Really good product",
    comment:
      "Great overall experience. The product looks even better in person.",
  },
  {
    id: 3,
    name: "Sam Wilson",
    rating: 5,
    title: "Worth every penny",
    comment:
      "A beautiful product with excellent attention to detail. Very happy with it.",
  },
];

export default function Reviews() {
  const [filter, setFilter] = useState("All");
  const [helpful, setHelpful] = useState<number[]>([]);

  const filteredReviews =
    filter === "All"
      ? reviews
      : reviews.filter(
          (review) => review.rating === Number(filter)
        );

  function toggleHelpful(id: number) {
    setHelpful((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <section className="reviews-section">
      <div className="reviews-heading">
        <div>
          <span className="detail-category">CUSTOMER FEEDBACK</span>
          <h2>What people are saying</h2>
        </div>

        <div className="reviews-score">
          <strong>4.7</strong>
          <span>★★★★★</span>
          <small>Based on 3 reviews</small>
        </div>
      </div>

      <div className="reviews-filter">
        {["All", "5", "4"].map((rating) => (
          <button
            key={rating}
            type="button"
            className={filter === rating ? "active" : ""}
            onClick={() => setFilter(rating)}
          >
            {rating === "All" ? "All reviews" : `${rating} stars`}
          </button>
        ))}
      </div>

      <div className="reviews-list">
        {filteredReviews.map((review) => (
          <article className="review-card" key={review.id}>
            <div className="review-card-top">
              <div>
                <h3>{review.name}</h3>
                <span className="review-stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>

              <small>Verified customer</small>
            </div>

            <h4>{review.title}</h4>
            <p>{review.comment}</p>

            <button
              type="button"
              className="review-helpful"
              onClick={() => toggleHelpful(review.id)}
            >
              {helpful.includes(review.id)
                ? "✓ Marked helpful"
                : "Was this helpful?"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
