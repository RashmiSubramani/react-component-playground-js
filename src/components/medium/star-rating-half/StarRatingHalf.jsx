import React, { useState } from "react";
import "./styles.css";

function StarRatingHalf() {
  const [rating, setRating] = useState(0); // State to store the currently selected rating (0, 0.5, 1, 1.5 ... 5)
  const [hoverRating, setHoverRating] = useState(0); // State to store the rating while hovering over stars (for preview)

  const handleClick = (value) => {
    setRating(value);
  };

  // Function to handle mouse movement over a star
  // Determines if the hover is on the left half or right half of the star
  const handleMouseMove = (e, starValue) => {
    const { left, width } = e.target.getBoundingClientRect(); // Get star's position and width
    const percent = (e.clientX - left) / width; // Calculate horizontal mouse position relative to star
    if (percent <= 0.5) {
      setHoverRating(starValue - 0.5); // Hovering on left half → half star
    } else {
      setHoverRating(starValue); // Hovering on right half → full star
    }
  };

  // Function to reset hover rating when mouse leaves a star
  const handleMouseLeave = () => {
    setHoverRating(0); // Remove hover effect
  };

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = hoverRating || rating; // Use hover rating if hovering, otherwise use selected rating
        return (
          <span
            key={star} // Unique key for each star
            className={`star ${
              fill >= star
                ? "full" // Fully filled star
                : fill >= star - 0.5
                ? "half" // Half filled star
                : "empty" // Empty star
            }`}
            onClick={
              () =>
                handleClick(
                  fill >= star - 0.5 && fill < star ? star - 0.5 : star
                ) // Handle click with 0.5 increment logic
            }
            onMouseMove={(e) => handleMouseMove(e, star)} // Track mouse position for hover
            onMouseLeave={handleMouseLeave} // Remove hover when leaving
          >
            ★
          </span>
        );
      })}
      <p>Rating: {rating}</p>
    </div>
  );
}

export default StarRatingHalf;
