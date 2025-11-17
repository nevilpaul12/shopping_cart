import "./App.css";
import { useEffect, useState } from "react";
import ProductCard from "./Component/card";

import { useNavigate } from "react-router-dom";

function App() {
  const [theProducts, setTheProducts] = useState([]);

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  const addToCart = (product, qty) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.qty += qty;
      setCart([...cart]);
      return;
    }
    setCart([
      ...cart,
      {
        id: product.id,
        title: product.title,
        price: product.price,
        qty: qty,
      },
    ]);
  };

  const goToCart = () => {
    navigate("/cart", { state: { cartItems: cart } });
  };

  function getAllProducts() {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setTheProducts(json));
  }

  useEffect(() => {
    getAllProducts();
  }, []);
  return (
    <div className="App">
      <nav>
        <p onClick={goToCart}>Cart ({cart.length})</p>
      </nav>
      <h1>Shopping Cart</h1>

      <div className="product_container">
        {theProducts.length > 0 &&
          theProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
