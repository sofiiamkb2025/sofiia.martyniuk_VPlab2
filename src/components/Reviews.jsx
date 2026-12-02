
import React, { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/12/comments"
        );

        if (!response.ok) {
          throw new Error("Помилка завантаження відгуків");
        }

        const data = await response.json();
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  return (
    <section className="rounded-[2.5rem] bg-[#28090f] border border-[#4a121d] p-6 sm:p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-[#ff6b81] mb-6">
        Відгуки попередніх роботодавців
      </h2>

      {loading && (
        <p className="text-gray-400">
          Завантаження відгуків...
        </p>
      )}

      {error && (
        <p className="text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && reviews.length === 0 && (
        <p className="text-gray-400">
          Відгуків поки немає.
        </p>
      )}

      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl bg-[#1a0508] border border-[#4a121d] p-5 text-left"
          >
            <h3 className="text-lg font-semibold text-[#ff6b81] mb-2">
              {review.name}
            </h3>

            <p className="text-sm text-gray-400 mb-3 break-all">
              {review.email}
            </p>

            <p className="text-gray-200 leading-relaxed">
              {review.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
