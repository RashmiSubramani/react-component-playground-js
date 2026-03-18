import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ProductCard } from "./ProductCard";
import "./styles.css";

const LIMIT_PER_PAGE = 10;

//Offset Pagination - asked in Interviews
export default function Pagination() {
  const [currentPageNumberIndex, setCurrentPageNumberIndex] = useState(0); // Tracks which page user is currently on (0-based index)
  //currentPageNumberIndex-0 skip-0
  //currentPageNumberIndex-1 skip-10
  //currentPageNumberIndex-2 skip-20
  const [products, setProducts] = useState([]);
  const [noOfPages, setNoOfPages] = useState(0); // Total number of pages calculated from API data

  useEffect(() => {
    fetchProducts();
  }, [currentPageNumberIndex]);

  async function fetchProducts() {
    const data = await fetch(
      `https://dummyjson.com/products?limit=${LIMIT_PER_PAGE}&skip=${
        currentPageNumberIndex * LIMIT_PER_PAGE
      }`,
    );
    const json = await data.json();
    setProducts(json.products);
    // Compute number of pages (ex: 100 items / 10 per page = 10 pages)
    setNoOfPages(Math.ceil(json.total / LIMIT_PER_PAGE));

    console.log("json", json);
  }
  //Fetch call
  //Add pagination UI
  //Add pagination for numbers
  //Add CSS for highlighted page
  //Add onclick for page selection
  //Products should be updated based on page selection
  //Add onclick for Prev and Next - Edge case when we reach left and right end
  //Suggest Shimmer UI on page number change

  return (
    <div>
      <div className="pagination-products">
        {products.map((product) => {
          const { id, title, discountPercentage, price, thumbnail } = product;
          return (
            <ProductCard
              key={id}
              id={id}
              title={title}
              price={price}
              thumbnail={thumbnail}
              discountPercentage={discountPercentage}
            />
          );
        })}
      </div>
      <div className="pagination-controls">
        {/* If we dont give this condition,
        skip = currentPageNumberIndex * LIMIT_PER_PAGE
        skip = -1 * 10 = -10
        API request becomes /products?limit=10&skip=-10
        which is invalid.

        | currentPageNumberIndex | skip | UI page |
        | ---------------------- | ---- | ------- |
        | 0                      | 0    | Page 1  |
        | 1                      | 10   | Page 2  |
        | 2                      | 20   | Page 3  |
        */}

        {currentPageNumberIndex > 0 && (
          <span
            className="pagination-nav"
            onClick={() => {
              setCurrentPageNumberIndex(
                (currentPageNumberIndex) => currentPageNumberIndex - 1,
              );
            }}
          >
            <FiChevronLeft /> Prev
          </span>
        )}

        {[...Array(noOfPages).keys()].map((pN) => (
          <span
            className={
              "pagination-page " +
              (pN === currentPageNumberIndex ? "pagination-page-active" : "")
            }
            key={pN}
            onClick={() => {
              setCurrentPageNumberIndex(pN);
            }}
          >
            {/* Since we have currentPageNumberIndex starting from 0, pN alone will start Pagination from 0 so adding 1 */}
            {pN + 1}
          </span>
        ))}

        {/* noOfPages - 1 - because we are using 0 indexing - prevents overflow

        noOfPages = 5          // pages: 0,1,2,3,4
        currentPageNumberIndex = 4 // last page

        User clicks Next :
        setCurrentPageNumberIndex(p => p + 1);
        // 4 → 5

        Now your API request breaks :
        skip = currentPageNumberIndex * LIMIT_PER_PAGE
        skip = 5 * 10 = 50
        But total items = 50
        /products?limit=10&skip=50

        */}
        {currentPageNumberIndex < noOfPages - 1 && (
          <span
            className="pagination-nav"
            onClick={() => {
              setCurrentPageNumberIndex(
                (currentPageNumberIndex) => currentPageNumberIndex + 1,
              );
            }}
          >
            Next <FiChevronRight />
          </span>
        )}
      </div>
    </div>
  );
}
