import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="ps-products">
      <h2>Product List</h2>

      <div className="ps-product-list">
        {products.map((product) => (
          <div key={product.id} className="ps-product-card">
            <img
              src={product.thumbnail || "https://via.placeholder.com/200"}
              alt={product.title}
              className="ps-product-image"
            />

            <div className="ps-product-info">
              <h4>{product.title}</h4>
              <p>{product.description.slice(0, 100)}...</p>

              <Link
                to={`/products/${product.id}`}
                className="ps-view-more"
                id={`product-${product.id}`}
              >
                View More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
