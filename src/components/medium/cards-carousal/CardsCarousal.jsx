import React, { useState } from "react";
import "./styles.css";

const cards = [
  { title: "Card 1", description: "Description for Card 1" },
  { title: "Card 2", description: "Description for Card 2" },
  { title: "Card 3", description: "Description for Card 3" },
];

function CardsCarousal() {
  console.log(cards);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!cards || cards.length === 0) {
    return <div>No cards available</div>;
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="carousel">
      <div className="card">
        <h1>{currentCard.title}</h1>
        <p>{currentCard.description}</p>
      </div>

      <div className="controls">
        <button
          onClick={() => setCurrentIndex((i) => i - 1)}
          disabled={currentIndex === 0}
          className="actionsButton"
        >
          Previous
        </button>

        <span>
          {currentIndex + 1} of {cards.length}
        </span>

        <button
          onClick={() => setCurrentIndex((i) => i + 1)}
          disabled={currentIndex === cards.length - 1}
          className="actionsButton"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default CardsCarousal;
