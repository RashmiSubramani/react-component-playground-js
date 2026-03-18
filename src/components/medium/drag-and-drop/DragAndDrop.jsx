import React, { useState, useCallback } from "react";
import "./styles.css";

const initialAvailable = [
  { id: "1", name: "Apple" },
  { id: "2", name: "Banana" },
  { id: "3", name: "Grape" },
  { id: "4", name: "Pineapple" },
  { id: "5", name: "Mango" },
];

export default function DragAndDrop() {
  const [availableFruits, setAvailableFruits] = useState(initialAvailable);
  const [droppedFruits, dsetDroppedFruits] = useState([]);

  const [draggedItem, setDraggedItem] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);

  const reorder = (list, startIndex, endIndex) => {
    const result = [...list];
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  const handleDragStart = useCallback((item, from) => {
    setDraggedItem(item);
    setDraggedFrom(from);
  }, []);

  const allowDrop = (e) => {
    e.preventDefault();
  };

  const handleDrop = useCallback(
    (targetListName, e) => {
      e.preventDefault();

      // No dragged item? Nothing to do.
      if (!draggedItem || !draggedFrom) return;

      // Identify source and target lists
      const isSameList = draggedFrom === targetListName;

      const sourceList =
        draggedFrom === "availableFruits" ? availableFruits : droppedFruits;

      const targetList =
        targetListName === "availableFruits" ? availableFruits : droppedFruits;

      // ------------------------------
      // 🟦 CASE 1: Reordering in the SAME list
      // ------------------------------
      if (isSameList) {
        const draggedIndex = sourceList.findIndex(
          (i) => i.id === draggedItem.id
        );

        // Get the ID of the drop target element
        const dropTargetId = e.target.getAttribute("data-id");
        const dropIndex = sourceList.findIndex((i) => i.id === dropTargetId);

        // If dropped outside any item → do nothing
        if (dropIndex === -1) return;

        // Only reorder if positions actually changed
        if (draggedIndex !== dropIndex) {
          const reordered = reorder(sourceList, draggedIndex, dropIndex);

          if (targetListName === "availableFruits") {
            setAvailableFruits(reordered);
          } else {
            dsetDroppedFruits(reordered);
          }
        }
      }

      // --------------------------------------
      // 🟩 CASE 2: Moving between different lists
      // --------------------------------------
      else {
        // Remove item from the source list
        const updatedSource = sourceList.filter((i) => i.id !== draggedItem.id);

        // Add item to target list
        const updatedTarget = [...targetList, draggedItem];

        // Update state based on source
        if (draggedFrom === "availableFruits") {
          setAvailableFruits(updatedSource);
          dsetDroppedFruits(updatedTarget);
        } else {
          dsetDroppedFruits(updatedSource);
          setAvailableFruits(updatedTarget);
        }
      }

      // Reset drag state
      setDraggedItem(null);
      setDraggedFrom(null);
    },

    [draggedItem, draggedFrom, availableFruits, droppedFruits]
  );

  const resetLists = () => {
    setAvailableFruits(initialAvailable);
    dsetDroppedFruits([]);
    setDraggedItem(null);
    setDraggedFrom(null);
  };

  const renderItem = (item, from) => (
    <div
      key={item.id}
      data-id={item.id}
      data-testid={`item-${item.id}`}
      draggable
      onDragStart={() => handleDragStart(item, from)}
      className="item"
    >
      {item.name}
    </div>
  );

  return (
    <div className="app-wrapper">
      <header className="header">
        <h1>Drag & Drop Fruits</h1>
        <button
          className="reset-btn"
          onClick={resetLists}
          data-testid="reset-button"
        >
          Reset Lists
        </button>
      </header>

      <div className="container1">
        {/* Available Column */}
        <div
          className="column"
          onDrop={(e) => handleDrop("availableFruits", e)}
          onDragOver={allowDrop} // While dragging over a box
          data-testid="available-column"
        >
          <h2 data-testid="available-title">Available Fruits</h2>

          {availableFruits.length === 0 && (
            <p className="empty" data-testid="available-empty">
              No fruits here
            </p>
          )}

          {availableFruits.map((item) => renderItem(item, "availableFruits"))}
        </div>

        {/* Dropped Column */}
        <div
          className="column drop-zone"
          onDrop={(e) => handleDrop("droppedFruits", e)}
          onDragOver={allowDrop} // While dragging over a box
          data-testid="dropped-column"
        >
          <h2 data-testid="dropped-title">Dropped Fruits</h2>

          {droppedFruits.length === 0 && (
            <p className="empty" data-testid="dropped-empty">
              Drop fruits here
            </p>
          )}

          {droppedFruits.map((item) => renderItem(item, "droppedFruits"))}
        </div>
      </div>
    </div>
  );
}
