import { useState } from "react";
import "./styles.css";

// Constants for grid configuration
const TOTAL = 9; // Total number of cells in the grid
const GRID_SIZE = 3; // Number of rows and columns (3x3 grid)

export default function GridLights2() {
  const [activeCells, setActiveCells] = useState(new Set()); // To track which cells are currently active
  const [activationOrder, setActivationOrder] = useState([]); // To track the order in which cells were activated
  const [isDeactivating, setIsDeactivating] = useState(false); // To indicate if the grid is currently in reverse deactivation mode - at that time clicks wont be allowed in grid

  const handleClick = (index) => {
    // Row 0:  0   1   2
    // Row 1:  3   4   5
    // Row 2:  6   7   8

    //  1. Suppose you click cell 0:
    //     activeCells → { 0 }
    //     activationOrder →[0]
    // 2. Click cell 1:
    //     activeCells → { 0, 1 }
    //     activationOrder →[0, 1]
    // 3. ...keep clicking until all 9 cells are active:
    // 4. activeCells.size === TOTAL → triggers reverse deactivation.

    if (isDeactivating || activeCells.has(index)) return; // Ignore click if already deactivating or cell is already active

    const updatedSet = new Set(activeCells); // Add clicked cell to activeCells set //Eg : {5, 6, 4, 7, 8}
    updatedSet.add(index);

    const updatedOrder = [...activationOrder, index]; // Add clicked cell to activation order //Eg : [5, 6, 4, 7, 8]
    console.log("activeCells", activeCells, updatedSet);
    console.log("activationOrder", activationOrder, updatedOrder);
    // Update states
    setActiveCells(updatedSet);
    setActivationOrder(updatedOrder);

    // If all cells are active, start reverse deactivation after short delay
    if (updatedSet.size === TOTAL) {
      setTimeout(() => startReverseDeactivation(updatedOrder), 300);
    }
  };

  const startReverseDeactivation = (order) => {
    setIsDeactivating(true); // 1. Prevent further clicks during deactivation
    const reverse = [...order].reverse(); // 2. Reverse the activation order

    // Deactivate cells one by one with a delay
    reverse.forEach((cellIndex, i) => {
      setTimeout(() => {
        // 3. Remove this cell from activeCells
        setActiveCells((prev) => {
          const copy = new Set(prev);
          copy.delete(cellIndex); // Remove cell from active set
          return copy;
        });

        // 4. If this was the last cell, reset states
        if (i === reverse.length - 1) {
          setTimeout(() => {
            setIsDeactivating(false);
            setActivationOrder([]);
          }, 100);
        }
      }, i * 300); // Delay each step by 300ms
    });
  };

  // Reset grid to initial state
  const resetGrid = () => {
    setActiveCells(new Set());
    setActivationOrder([]);
    setIsDeactivating(false);
  };

  return (
    <div className="main-container">
      <h1 className="grid-title">Grid Lights II</h1>

      {/* Reset button */}
      <div className="button-section">
        <button
          onClick={resetGrid}
          data-testid="reset-btn"
          className="reset-button"
        >
          Reset Grid
        </button>
      </div>

      {/* Grid container */}
      <div className="cinema-hall" data-testid="grid-lights">
        {Array.from({ length: GRID_SIZE }, (_, rowIdx) => (
          <div className="row" key={rowIdx}>
            {Array.from({ length: GRID_SIZE }, (_, colIdx) => {
              const index = rowIdx * GRID_SIZE + colIdx; // Calculate 1D index
              const isActive = activeCells.has(index); // Check if cell is active
              return (
                <div
                  key={index}
                  className={`cell col ${isActive ? "active" : ""}`} // Apply active class
                  onClick={() => handleClick(index)}
                  data-testid={`cell-${index}`}
                ></div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
