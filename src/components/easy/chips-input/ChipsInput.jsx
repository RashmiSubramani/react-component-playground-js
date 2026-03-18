import { useState } from "react";
import { FiX } from "react-icons/fi";
import "./styles.css";

/**
 * ChipsInput Component - Interactive tag/chip input with keyboard navigation
 * Features:
 * - Add chips by pressing Enter
 * - Delete chips with X button or Backspace
 * - Prevents duplicate chips
 */
export default function ChipsInput() {
  const [inputValue, setInputValue] = useState("");
  const [chips, setChips] = useState(["history", "hello"]);

  // Handle keyboard interactions
  function handleKeyDown(e) {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      // Add new chip if it doesn't already exist
      if (!chips.includes(inputValue.trim())) {
        setChips((prev) => [...prev, inputValue.trim()]);
      }
      setInputValue("");
    }
    // Delete last chip when input is empty and backspace is pressed
    else if (e.key === "Backspace" && inputValue === "" && chips.length > 0) {
      setChips((prev) => prev.slice(0, -1));
    }
  }

  // Remove chip by index
  function handleDelete(index) {
    setChips((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="chips-wrapper">
      <input
        type="text"
        placeholder="Type anything and press Enter"
        className="chips-inputBox"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div className="chips-container">
        {chips.map((chip, index) => {
          return (
            <div key={`${chip}-${index}`} className="chips-chipWrapper">
              <div className="chips-chip">{chip}</div>
              <button className="chips-deleteBtn" onClick={() => handleDelete(index)}>
                <FiX />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
