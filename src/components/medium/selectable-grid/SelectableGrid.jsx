/* eslint-disable react/prop-types */

import { useCallback, useState } from "react";
import "./styles.css";

/**
 * SelectableGrid
 * ----------------
 * Renders a grid of boxes where the user can click and drag
 * to select a rectangular region of cells.
 *
 * 1. create grid based on rows and cols props
 * 2. handle mouse events to track selection
 * 3. highlight selected boxes
 */
const SelectableGrid = ({ rows = 10, cols = 10 }) => {
  // Tracks whether the mouse button is currently pressed
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Stores the selected box numbers (1-based index)
  const [selectedBoxes, setSelectedBoxes] = useState([]);

  /**
   * Triggered when user presses mouse on a box
   * - Starts selection mode
   * - Marks the clicked box as the starting point
   */
  const handleMouseDown = (boxNumber) => {
    setIsMouseDown(true);
    setSelectedBoxes([boxNumber]); // First box = selection start
  };

  /**
   * Triggered when mouse enters another box while pressed
   * - Calculates a rectangular selection between
   *   start box and current box
   */
  const handleMouseEnter = useCallback(
    (boxNumber) => {
      if (!isMouseDown) return;

      // First selected box is treated as the starting point
      const startBox = selectedBoxes[0];
      const endBox = boxNumber;

      // Convert box number to row & column (0-based index)
      const startRow = Math.floor((startBox - 1) / cols);
      const startCol = (startBox - 1) % cols;

      const endRow = Math.floor((endBox - 1) / cols);
      const endCol = (endBox - 1) % cols;

      // Determine rectangle boundaries
      const minRow = Math.min(startRow, endRow);
      const maxRow = Math.max(startRow, endRow);
      const minCol = Math.min(startCol, endCol);
      const maxCol = Math.max(startCol, endCol);

      // Collect all boxes within the rectangle
      const selected = [];
      for (let row = minRow; row <= maxRow; row++) {
        for (let col = minCol; col <= maxCol; col++) {
          // Convert row & column back to box number (1-based)
          selected.push(row * cols + col + 1);
        }
      }

      setSelectedBoxes(selected);
    },
    [isMouseDown, cols, selectedBoxes]
  );

  /**
   * Triggered when mouse button is released
   * - Ends selection mode
   */
  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  return (
    <div>
      <div
        className="sg-grid"
        // CSS variables used to dynamically control grid size
        style={{ "--sg-rows": rows, "--sg-cols": cols }}
        onMouseUp={handleMouseUp}
      >
        {/* Render total boxes = rows * cols */}
        {[...Array(rows * cols).keys()].map((i) => (
          <div
            key={i}
            // Apply "sg-selected" class if box is part of selection
            className={`sg-box ${selectedBoxes.includes(i + 1) ? "sg-selected" : ""}`}
            onMouseDown={() => handleMouseDown(i + 1)}
            onMouseEnter={() => handleMouseEnter(i + 1)}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <div className="sg-info">
        Selected Cells: {selectedBoxes.length}
      </div>
    </div>
  );
};

export default SelectableGrid;
