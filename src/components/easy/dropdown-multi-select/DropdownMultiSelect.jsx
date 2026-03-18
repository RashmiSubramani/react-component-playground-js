import { useEffect, useRef, useState } from "react";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";
import "./styles.css";

const DropdownMultiSelect = ({ options = [], isMulti = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [selected, setSelected] = useState(isMulti ? [] : null);

  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Select logic
  const handleSelect = (option) => {
    if (isMulti) {
      setSelected((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      );
    } else {
      setSelected(option);
      setIsOpen(false);
    }
  };

  // Keyboard navigation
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

  return (
    <div
      className="dms-dropdown"
      ref={dropdownRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Trigger */}
      <div className="dms-header" onClick={() => setIsOpen(!isOpen)}>
        <span>
          {isMulti
            ? selected.length
              ? selected.join(", ")
              : "Select options"
            : selected || "Select option"}
        </span>
        <span className="dms-arrow">
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </span>
      </div>

      {/* Menu */}
      {isOpen && (
        <ul className="dms-menu">
          {options.map((option, index) => (
            <li
              key={option}
              className={`dms-item
                ${index === highlightedIndex ? "dms-active" : ""}
                ${isMulti && selected.includes(option) ? "dms-selected" : ""}`}
              onClick={() => handleSelect(option)}
            >
              {isMulti && (
                <input
                  type="checkbox"
                  readOnly
                  checked={selected.includes(option)}
                  className="dms-checkbox"
                />
              )}
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default function DropdownMultiSelectWrapper() {
  return (
    <div className="dms-wrapper">
      <DropdownMultiSelect
        options={["Admin", "Editor", "Viewer"]}
        isMulti={true}
      />
    </div>
  );
}
