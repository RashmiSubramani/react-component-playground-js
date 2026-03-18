import { useState } from "react";
import "./styles.css";

// GridLight.jsx
const GridLights = ({ n = 3 }) => {
  // Create a 2D grid of size x size and fill it with zeros
  // 0 → OFF, 1 → ON
  const [grid, setGrid] = useState(
    Array(n)
      .fill(null)
      .map(() => Array(n).fill(0))
  );
  console.log(grid);
  //Initial grid
  // [
  //   [0, 0, 0, 0, 0],
  //   [0, 0, 0, 0, 0],
  //   [0, 0, 0, 0, 0],
  //   [0, 0, 0, 0, 0],
  //   [0, 0, 0, 0, 0]
  // ]

  // Toggles the clicked cell + its adjacent neighbors
  const toggle = (row, col) => {
    // Directions: current cell, top, bottom, left, right
    const directions = [
      [0, 0], // current
      [-1, 0], // top
      [1, 0], // bottom
      [0, -1], // left
      [0, 1], // right
    ];

    // Update grid immutably
    setGrid((prevGrid) => {
      // Deep copy the previous grid (copy each row)
      const newGrid = prevGrid.map((row) => [...row]);

      // row and col are the coordinates of the cell you clicked.
      // dx and dy are offsets from the directions array.
      // x and y are the actual coordinates of the neighbor cell (or the clicked cell itself).

      // Example:
      // Suppose you clicked on cell (2, 2):
      // Current cell: [0, 0] → x = 2 + 0 = 2, y = 2 + 0 = 2 ✅ toggles (2,2)
      // Top: [-1, 0] → x = 2 - 1 = 1, y = 2 + 0 = 2 ✅ toggles (1,2)
      // Bottom: [1, 0] → x = 2 + 1 = 3, y = 2 + 0 = 2 ✅ toggles (3,2)
      // Left: [0, -1] → x = 2 + 0 = 2, y = 2 - 1 = 1 ✅ toggles (2,1)
      // Right: [0, 1] → x = 2 + 0 = 2, y = 2 + 1 = 3 ✅ toggles (2,3)

      // So the clicked cell and its 4 neighbors are toggled.

      // Loop through each direction
      directions.forEach(([dx, dy]) => {
        const x = row + dx;
        const y = col + dy;

        // Check boundaries to make sure all indexes are inside grid
        if (x >= 0 && x < n && y >= 0 && y < n) {
          // Toggle: 0 → 1, 1 → 0
          newGrid[x][y] = newGrid[x][y] === 0 ? 1 : 0;
        }
      });

      return newGrid;
    });
  };

  return (
    <div className="container">
      <h2>Grid Lights</h2>
      <div>
        {/* Render rows */}
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} style={{ display: "flex" }}>
            {/* Render columns inside each row */}
            {row.map((cell, colIndex) => (
              <div
                key={colIndex}
                onClick={() => toggle(rowIndex, colIndex)} // Click handler
                role="cell"
                style={{
                  width: 40,
                  height: 40,
                  margin: 2,
                  backgroundColor: cell === 1 ? "gold" : "lightgray", // ON or OFF
                  border: "1px solid black",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
export default GridLights;

// Step 1: Directions array
// const directions = [
//   [0, 0],   // current
//   [-1, 0],  // top
//   [1, 0],   // bottom
//   [0, -1],  // left
//   [0, 1]    // right
// ];

// Offsets tell us which cells to toggle relative to (2,0).

// Step 2: Compute coordinates
// Direction	dx	dy	x = row+dx	y = col+dy	Inside grid?
// Current	0	0	2	0	✅ Yes
// Top	-1	0	1	0	✅ Yes
// Bottom	1	0	3	0	✅ Yes
// Left	0	-1	2	-1	❌ No, outside left edge
// Right	0	1	2	1	✅ Yes
// Notice left neighbor (2,-1) is invalid, so it will not toggle.

// Step 3: Toggle each valid cell
// Assume initial grid is all 0:
// (2,0) → 0 → 1 ✅ (clicked)
// (1,0) → 0 → 1 ✅ (top neighbor)
// (3,0) → 0 → 1 ✅ (bottom neighbor)
// (2,-1) → invalid ❌ (ignored)
// (2,1) → 0 → 1 ✅ (right neighbor)

// Step 4: Resulting grid snippet

// Before click:
// [0,0,0,0,0]
// [0,0,0,0,0]
// [0,0,0,0,0]
// [0,0,0,0,0]
// [0,0,0,0,0]

// After click on (2,0):
// [0,0,0,0,0]
// [1,0,0,0,0]  ← top neighbor toggled
// [1,1,0,0,0]  ← clicked + right toggled
// [1,0,0,0,0]  ← bottom neighbor toggled
// [0,0,0,0,0]

// ✅ Flow Summary
// 1. Click cell (2,0)
// 2. Loop through directions
// 3. Compute neighbors: x = row + dx, y = col + dy
// 4. Check boundaries: (x >= 0 && x < n && y >= 0 && y < n)
// 5. (2,-1) fails, so left neighbor does not toggle
// 6. Toggle all valid cells: 0 → 1 or 1 → 0
// Result: clicked cell and neighbors inside the grid are toggled; edge neighbor outside the grid is ignored.
