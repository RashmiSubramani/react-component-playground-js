import React, { useState, useCallback } from "react";
import "./styles.css"; // Import the CSS

const SortableList = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  // useCallback to memoize the sorting function
  const sortItems = useCallback((order) => {
    setItems((prevItems) => {
      const sortedItems = [...prevItems];

      sortedItems.sort((a, b) => {
        if (order === "asc") {
          return a.localeCompare(b);
        } else {
          return b.localeCompare(a);
        }
      });

      return sortedItems;
    });
  }, []); // Memoized function does not depend on any dynamic state

  // Handle adding a new item to the list
  const handleAddItem = () => {
    if (newItem) {
      setItems((prevItems) => [...prevItems, newItem]);
      setNewItem(""); // Clear input field after adding
    }
  };

  return (
    <div className="sortable-list-container">
      <h3>Sortable List</h3>

      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Add a new item"
      />

      <button onClick={handleAddItem}>Add Item</button>

      <div>
        <button onClick={() => sortItems("asc")}>Sort Ascending</button>
        <button onClick={() => sortItems("desc")}>Sort Descending</button>
      </div>

      <div className="list-items">
        {items.map((item, index) => (
          <li key={index} id={`item-${index}`}>
            {item}
          </li>
        ))}
      </div>
    </div>
  );
};

export default SortableList;
