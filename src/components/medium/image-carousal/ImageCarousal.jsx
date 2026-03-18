import React, { useState } from "react";
import "./styles.css";

const images = [
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel1.jpg",
    alt: "nature",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel2.jpg",
    alt: "Beach",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel3.jpg",
    alt: "Yak",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel4.jpg",
    alt: "Hay",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel5.jpg",
    alt: "Plants",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel6.jpg",
    alt: "Building",
  },
];

const ImageCarousal = () => {
  const [active, setActive] = useState(0);

  if (images.length <= 0) {
    return <div>No images available.</div>;
  }

  return (
    <div className="imgCarousal">
      <button
        id="Previous"
        className="prevBtn"
        onClick={() =>
          setActive((active) =>
            active - 1 < 0 ? images.length - 1 : active - 1
          )
        }
      >
        Prev
      </button>

      {images.map(
        (img, index) => active === index && <img src={img.src} alt={img.alt} />
      )}

      <button
        id="Next"
        className="nextBtn"
        onClick={() =>
          setActive((active) =>
            active + 1 > images.length - 1 ? 0 : active + 1
          )
        }
      >
        Next
      </button>
      <div className="pgBtnWrapper">
        {[...Array(images.length).keys()].map((img, index) => (
          <div
            key={index}
            id={`pageButton-${index}`}
            className={`circle ${active === index ? "activeBtn" : ""}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousal;
