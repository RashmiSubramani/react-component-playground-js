import React, { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Star Rating</h1>
      <h3>by NamasteDev</h3>

      {/* Render 5 stars */}
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => setRating(star)} // Update rating when clicked
            style={{
              fontSize: "30px",
              cursor: "pointer",
              color: star <= rating ? "gold" : "gray",
              marginRight: "5px",
            }}
          >
            ★
          </span>
        ))}
      </div>

      {/* Show current rating */}
      <p>Current Rating: {rating}</p>

      {/* Reset button */}
      <button
        onClick={() => setRating(0)}
        style={{
          marginTop: "10px",
          padding: "8px 15px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Reset Rating
      </button>
    </div>
  );
}

export default StarRating;
