import React, { useState } from "react";

import "../styles/card.css";

const ProductCard = ({ product, addToCart }) => {
  const [qty, setQty] = React.useState(1);

  return (
    <div id="product_card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="product_description">{product.description.slice(0, 120)}</p>
      <h5>${product.price}</h5>
      <div>
        <button
          onClick={() => {
            qty > 1 && setQty(qty - 1);
          }}
        >
          -
        </button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button onClick={() => addToCart(product, qty)}>Add to cart</button>
    </div>
  );
};

export default ProductCard;
