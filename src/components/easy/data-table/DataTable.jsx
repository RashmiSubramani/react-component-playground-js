import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./styles.css";

function DataTable() {
  const data = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 22 },
    { id: 4, name: "David", age: 28 },
    { id: 5, name: "Eve", age: 27 },
    { id: 6, name: "Frank", age: 33 },
    { id: 7, name: "Grace", age: 24 },
    { id: 8, name: "Hank", age: 26 },
    { id: 9, name: "Ivy", age: 21 },
    { id: 10, name: "Jack", age: 29 },
  ];
  const [pageSize, setPageSize] = useState(5);
  const [currentPageNo, setCurrentPageNo] = useState(1);
  const totalPages = Math.ceil(data.length / pageSize);

  function handleNext() {
    if (currentPageNo < totalPages) {
      setCurrentPageNo((prev) => prev + 1);
    }
  }

  function handlePrevious() {
    if (currentPageNo > 1) {
      setCurrentPageNo((prev) => prev - 1);
    }
  }

  function handlePageSizeChange(e) {
    setPageSize(e.target.value);
    setCurrentPageNo(1);
  }

  // Pagination calculation
  //We have all data, but we only want to show one page at a time.
  //Pages are 1-based, but array indexes are 0-based.
  // | Page | Rows shown | startIndex           |
  // | ---- | ---------- | -------------------- |
  // | 1    | rows 0–4   | (1 − 1) × 5 = **0**  |
  // | 2    | rows 5–9   | (2 − 1) × 5 = **5**  |
  // | 3    | rows 10–14 | (3 − 1) × 5 = **10** |
  // startIndex tells us where the page starts in the array

  //startIndex → where to start
  // startIndex + pageSize → where to stop (last value is excluded)
  const startIndex = (currentPageNo - 1) * pageSize;
  const currentData = data.slice(startIndex, startIndex + pageSize);

  // Table headers (derived dynamically)
  const headers = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div className="dt-wrapper">
      <h2>Data Table</h2>

      {data.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <>
          <table className="dt-table">
            <thead>
              <tr>
                {headers.map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.map((row, idx) => (
                <tr key={idx}>
                  {headers.map((key) => (
                    <td key={key}>{row[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="dt-controls">
            <div className="dt-nav">
              <button
                className="dt-btn"
                onClick={handlePrevious}
                disabled={currentPageNo === 1}
              >
                <FiChevronLeft /> Previous
              </button>

              <span className="dt-page-info">
                Page {currentPageNo} of {totalPages}
              </span>

              <button
                className="dt-btn"
                onClick={handleNext}
                disabled={currentPageNo === totalPages}
              >
                Next <FiChevronRight />
              </button>
            </div>

            <div className="dt-page-size">
              Rows per page:{" "}
              <select value={pageSize} onChange={handlePageSizeChange}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default DataTable;
