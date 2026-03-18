import React, { useState, useEffect, useRef } from "react";
import "./styles.css";

function MultiSelectDropdown() {
  const OPTIONS = [
    "Option 1",
    "Option 2",
    "Option 3",
    "Option 4",
    "Option 5",
    "Option 6",
    "Option 7",
    "Option 8",
    "Option 9",
    "Option 10",
  ];

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);
  const [submittedOptions, setSubmittedOptions] = useState([]);

  const dropdownRef = useRef(null);

  // ------------------------------
  // Toggle dropdown
  // ------------------------------
  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
    setErrorMessage(null);
  };

  // ------------------------------
  // Close dropdown when clicking outside
  // ------------------------------
  useEffect(() => {
    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // ------------------------------
  // Select / Deselect option
  // ------------------------------
  const toggleOption = (option) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
    setErrorMessage(null);
  };

  // ------------------------------
  // Reset selections
  // ------------------------------
  const resetSelection = () => {
    setSelectedOptions([]);
    setErrorMessage(null);
  };

  // ------------------------------
  // Submit handler
  // ------------------------------
  const handleSubmit = () => {
    if (selectedOptions.length === 0) {
      setErrorMessage("Please select at least one option.");
      setSubmittedOptions([]);
      return;
    }

    setSubmittedOptions(selectedOptions);
    setErrorMessage(null);
  };

  return (
    <div className="dropdown-container">
      <h2 className="dropdown-title">Multiselect Dropdown Menu</h2>

      <label data-testid="label" className="dropdown-label">
        Select Options:
      </label>

      <div className="dropdown-wrapper" ref={dropdownRef}>
        {/* Dropdown Button */}
        <button
          data-testid="dropdown-button"
          className="dropdown-toggle"
          onClick={toggleDropdown}
        >
          <span
            data-testid="dropdown-icon"
            className={`dropdown-icon ${isDropdownOpen ? "rotate" : ""}`}
          >
            ▼
          </span>

          <span className="dropdown-button-label">
            {selectedOptions.length > 0
              ? `${selectedOptions.length} selected`
              : "Choose Options"}
          </span>
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <ul data-testid="dropdown-menu" className="dropdown-menu">
            {/* Reset */}
            <li
              className="dropdown-reset"
              data-testid="reset-button"
              onClick={resetSelection}
            >
              Reset Selection
            </li>

            {/* Options */}
            {OPTIONS.map((opt) => (
              <li
                key={opt}
                data-testid={`option-${opt}`}
                className="dropdown-option"
                onClick={() => toggleOption(opt)}
              >
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(opt)}
                  readOnly
                />
                <span className="option-label">{opt}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <p data-testid="error-message" className="error">
          {errorMessage}
        </p>
      )}

      {/* Submit Button */}
      <button
        data-testid="submit-button"
        className="submit-button"
        onClick={handleSubmit}
      >
        Submit
      </button>

      {/* Submitted Results */}
      <div className="result-area">
        {submittedOptions.length > 0 && (
          <span data-testid="selected-options">
            Selected : {submittedOptions.join(", ")}
          </span>
        )}
      </div>
    </div>
  );
}

export default MultiSelectDropdown;
