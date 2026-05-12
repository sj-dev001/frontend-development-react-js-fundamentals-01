import product from "./product.js";

function Image() {
  return (
    <div className="product-image-wrapper">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
    </div>
  );
}

export default Image;
