import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "./ProductCard.jsx";
import "./styles.css";

const PAGE_SIZE = 10;

export default function PaginationProducts() {
  const [products, setProducts] = useState([]);
  const [noOfPages, setNoOfPages] = useState(0);
  const [currentPageNumberIndex, setCurrentPageNumberIndex] = useState(0);

  useEffect(() => {
    fetchProducts();
  }, [currentPageNumberIndex]); // 🔥 IMPORTANT FIX

  async function fetchProducts() {
    const data = await fetch(
      `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${
        currentPageNumberIndex * PAGE_SIZE
      }`
    );
    const json = await data.json();

    setProducts(json.products);
    setNoOfPages(Math.ceil(json.total / PAGE_SIZE));
  }

  if (products.length === 0) {
    return <div>No products found</div>;
  }

  return (
    <div>
      <div className="pg-controls">
        {/* Prev */}
        <button
          className="pg-nav"
          data-testid="previous"
          disabled={currentPageNumberIndex === 0}
          onClick={() => setCurrentPageNumberIndex((prev) => prev - 1)}
        >
          <FiChevronLeft /> Previous
        </button>

        {/* Page Numbers */}
        {[...Array(noOfPages).keys()].map((pN) => (
          <span
            key={pN}
            onClick={() => setCurrentPageNumberIndex(pN)}
            className={
              "pg-number " +
              (pN === currentPageNumberIndex ? "pg-number-active" : "")
            }
          >
            {pN + 1}
          </span>
        ))}

        {/* Next */}
        <button
          className="pg-nav"
          data-testid="next"
          disabled={currentPageNumberIndex === noOfPages - 1}
          onClick={() => setCurrentPageNumberIndex((prev) => prev + 1)}
        >
          Next <FiChevronRight />
        </button>
      </div>

      {/* Product Cards */}
      <div className="pg-card-wrapper">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.thumbnail}
            title={product.title}
          />
        ))}
      </div>
    </div>
  );
}
