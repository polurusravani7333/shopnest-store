// Shows 5 stars, filling as many as the rounded rating.
function Rating({ rate = 0, count = 0 }) {
  const filled = Math.round(rate);
  return (
    <div className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= filled ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </span>
      <span className="rating-text">
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  );
}

export default Rating;
