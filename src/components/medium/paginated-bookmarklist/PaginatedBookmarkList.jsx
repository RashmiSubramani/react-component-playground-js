// PaginatedBookmarkList.js
import React, { useState } from "react";
import "./styles.css";

const ARTICLES_PER_PAGE = 5;

// ---------------------------------------------------------
// ✅ generateDummyArticles(count)
// Returns an array of `count` articles
// Each article has: id, title, content, bookmarked (default false)
// ---------------------------------------------------------
function generateDummyArticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `Article ${i + 1}`,
    content: `This is the content of article ${i + 1}.`,
    bookmarked: false,
  }));
}

export default function PaginatedBookmarkList() {
  // ---------------------------------------------------------
  // ✅ State Variables
  // articles → full list of articles
  // currentPage → current active pagination page
  // showOnlyBookmarked → filter toggle for bookmarked items
  // ---------------------------------------------------------
  const [articles, setArticles] = useState(generateDummyArticles(23));
  const [currentPage, setCurrentPage] = useState(1);
  const [showOnlyBookmarked, setShowOnlyBookmarked] = useState(false);

  // ---------------------------------------------------------
  // ✅ toggleBookmark(id)
  // Flip the "bookmarked" field of the selected article
  // ---------------------------------------------------------
  function toggleBookmark(id) {
    setArticles((prev) =>
      prev.map((article) =>
        article.id === id
          ? { ...article, bookmarked: !article.bookmarked }
          : article
      )
    );
  }

  // ---------------------------------------------------------
  // ✅ getFilteredArticles()
  // If checkbox ON → return only bookmarked articles
  // Otherwise → return all articles
  // ---------------------------------------------------------
  function getFilteredArticles() {
    return showOnlyBookmarked
      ? articles.filter((article) => article.bookmarked)
      : articles;
  }

  // ---------------------------------------------------------
  // ✅ total number of pages
  // Depends on how many articles remain after filtering
  // ---------------------------------------------------------
  const totalPages = Math.ceil(
    getFilteredArticles().length / ARTICLES_PER_PAGE
  );

  // ---------------------------------------------------------
  // ✅ getCurrentArticles()
  //
  // - Get filtered list
  // - Compute pagination start index
  // - Slice only the articles for the current page
  // ---------------------------------------------------------
  function getCurrentArticles() {
    const filtered = getFilteredArticles();
    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
    return filtered.slice(startIndex, startIndex + ARTICLES_PER_PAGE);
  }

  const currentArticles = getCurrentArticles();

  // ---------------------------------------------------------
  // ✅ goToPage(page)
  // Ensures the page stays between 1 and totalPages
  // ---------------------------------------------------------
  function goToPage(page) {
    const newPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(newPage);
  }

  return (
    <div className="paginated-container" data-testid="paginated-container">
      <div className="header" data-testid="header">
        <h2>Articles</h2>

        {/* Bookmark filter checkbox */}
        <label htmlFor="bookmark-filter">
          <input
            id="bookmark-filter"
            data-testid="bookmark-filter-checkbox"
            type="checkbox"
            checked={showOnlyBookmarked}
            onChange={() => {
              setShowOnlyBookmarked(!showOnlyBookmarked);
              setCurrentPage(1); // Reset to page 1 when filter changes
            }}
          />
          Show only bookmarked
        </label>
      </div>

      {/* If no articles match filter or pagination */}
      {currentArticles.length === 0 ? (
        <p data-testid="no-articles-message">No articles to display.</p>
      ) : (
        currentArticles.map((article) => (
          <div
            key={article.id}
            className="article-card"
            data-testid={`article-card-${article.id}`}
          >
            <h3>
              {article.title}

              {/* Bookmark toggle icon */}
              <span
                className={`bookmark ${article.bookmarked ? "active" : ""}`}
                onClick={() => toggleBookmark(article.id)}
                data-testid={`bookmark-icon-${article.id}`}
                role="button"
                aria-label={`Bookmark toggle for ${article.title}`}
                style={{ cursor: "pointer", marginLeft: "8px" }}
              >
                ★
              </span>
            </h3>

            <p>{article.content}</p>
          </div>
        ))
      )}

      {/* Pagination Controls */}
      <div className="pagination" data-testid="pagination-controls">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          data-testid="prev-button"
        >
          Prev
        </button>

        <span data-testid="page-info">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          data-testid="next-button"
        >
          Next
        </button>
      </div>
    </div>
  );
}
