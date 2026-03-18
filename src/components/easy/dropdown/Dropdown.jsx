import { useEffect, useRef, useState } from "react";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";
import "./styles.css";

const Dropdown = ({ options = [], placeholder = "Select option" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const dropdownRef = useRef(null);

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      // e.target → element that was clicked
      // dropdownRef.current.contains(e.target)
      // ✅ true → click happened inside dropdown
      // ❌ false → click happened outside dropdown
      // Mouse Down Anywhere
      //         ↓
      // document listener fires
      //         ↓
      // Check: is click inside dropdown?
      //         ↓
      // YES → do nothing
      // NO  → close dropdown

      // Why not just attach onMouseDown to dropdown?
      // Because that cannot detect outside clicks.
      // Example:
      // Clicking outside the dropdown
      // Dropdown never receives the event
      // So it cannot close itself
      // 👉 That's why we listen at the document level

      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      setHighlightedIndex((prev) =>
        prev < options.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter") {
      handleSelect(options[highlightedIndex]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div
      className="dd-dropdown"
      ref={dropdownRef}
      tabIndex="0"
      onKeyDown={handleKeyDown}
    >
      {/* Dropdown Header */}
      <div
        className="dd-header"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selected || placeholder}
        <span className="dd-arrow">
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </span>
      </div>

      {/* Dropdown List */}
      {isOpen && (
        <ul className="dd-list">
          {options.map((option, index) => (
            <li
              key={option}
              className={`dd-item ${
                index === highlightedIndex ? "dd-active" : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default function DropdownWrapper() {
  return (
    <div className="dd-wrapper">
      <Dropdown
        placeholder="Choose a role"
        options={["Admin", "Editor", "Viewer"]}
      />
    </div>
  );
}
