import "./styles.css";

const ProductCard = ({ image, title }) => {
  return (
    <div className="pg-card">
      <img src={image} alt="img" />
      <div className="pg-card-title">{title}</div>
    </div>
  );
};

export default ProductCard;
