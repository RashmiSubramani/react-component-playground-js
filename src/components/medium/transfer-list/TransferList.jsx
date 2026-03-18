import React, { useState } from "react";
import "./styles.css";

// TransferList Component: Moves items between two lists (Available ↔ Selected)
export default function TransferList() {
  // State for items in the Available list
  const [availableItems, setAvailableItems] = useState([
    "Item A",
    "Item B",
    "Item C",
  ]);

  // State for items in the Selected list
  const [selectedItems, setSelectedItems] = useState([]);

  // State to track which items are checked (selected for transfer)
  // Example: { "Item A": true, "Item B": false }
  const [checked, setChecked] = useState({});

  // Toggle checkbox state for a given item
  function handleCheck(item) {
    setChecked((prev) => ({
      ...prev, // Keep previous checked states
      [item]: !prev[item], // Toggle the checked state of the clicked item
    }));
  }

  // Move checked items from Available → Selected
  function moveToSelected() {
    // Find all items in Available that are checked
    const toMove = availableItems.filter((item) => checked[item]);

    // Add these items to the Selected list
    setSelectedItems((prev) => [...prev, ...toMove]);

    // Remove these items from the Available list
    setAvailableItems((prev) => prev.filter((item) => !checked[item]));

    // Reset the checked state of moved items
    resetChecked(toMove);
  }

  // Move checked items from Selected → Available
  function moveToAvailable() {
    // Find all items in Selected that are checked
    const toMove = selectedItems.filter((item) => checked[item]);

    // Add these items back to the Available list
    setAvailableItems((prev) => [...prev, ...toMove]);

    // Remove these items from the Selected list
    setSelectedItems((prev) => prev.filter((item) => !checked[item]));

    // Reset the checked state of moved items
    resetChecked(toMove);
  }

  // Remove items from the "checked" state after moving
  function resetChecked(items) {
    setChecked((prev) => {
      const newChecked = { ...prev };
      items.forEach((item) => delete newChecked[item]); // delete moved items
      return newChecked;
    });
  }

  // Render the component
  return (
    <div className="container">
      {/* Available Items List */}
      <div>
        <div>Available</div>
        {availableItems.map((item, index) => (
          <div key={index}>
            <label>
              {/* Checkbox for selecting an item */}
              <input
                type="checkbox"
                checked={checked[item] || false} // controlled checkbox
                onChange={() => handleCheck(item)} // toggle check
              />
              {item} {/* Display item name */}
            </label>
          </div>
        ))}
      </div>

      {/* Transfer Buttons */}
      <div>
        <button onClick={moveToSelected}>→</button> {/* Move to Selected */}
        <button onClick={moveToAvailable}>←</button> {/* Move to Available */}
      </div>

      {/* Selected Items List */}
      <div>
        <div>Selected</div>
        {selectedItems.map((item, index) => (
          <div key={index}>
            <label>
              <input
                type="checkbox"
                checked={checked[item] || false} // controlled checkbox
                onChange={() => handleCheck(item)} // toggle check
              />
              {item} {/* Display item name */}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
