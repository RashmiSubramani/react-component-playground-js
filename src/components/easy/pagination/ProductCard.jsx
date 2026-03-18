export function ProductCard({
  id,
  title,
  discountPercentage,
  price,
  thumbnail,
}) {
  return (
    <div className="product-card">
      <img src={thumbnail} alt="product" className="product-card-img" />
      <h1 className="product-card-title">
        {id}-{title}
      </h1>
      <h2 className="product-card-price">Rs {price}</h2>
      <h3 className="product-card-discount">{discountPercentage}% offer</h3>
    </div>
  );
}
