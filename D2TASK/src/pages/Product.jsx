import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";


function Product(props) {
  const { name } = useParams();
  const navigate = useNavigate();
  const products = {
    Clothes: [
      { name: "t-shirt", price: 300 },
      { name: "Shirt", price: 250 },
      { name: "Pants", price: 400 },
      { name: "Socks", price: 200 },
      { name: "Kurthi", price: 350 },
    ],
    Accesories: [
      { name: "Belt", price: 800 },
      { name: "Chain", price: 600 },
      { name: "Earigs", price: 1200 },
      { name: "phone case", price: 25000 },
      { name: "Earphones", price: 500 },
    ],
    Games: [
      { name: "GTA vice city", price: 200 },
      { name: "Far Cry", price: 500 },
      { name: "Minecraft", price: 300 },
      { name: "Mario Bros", price: 150 },
      { name: "Call Duty", price: 100 },
    ],
    Footwear: [
      { name: "Clogs", price: 400 },
      { name: "flip-flops", price: 300 },
      { name: "Nike sneakers", price: 1500 },
      { name: "Boots", price: 800 },
      { name: "Sandals", price: 250 },
    ],
    
  };
  const list = products[name] || []
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (index, value) => {
    setQuantities({ ...quantities, [index]: Number(value) });
  };
  const handleAddToCart = (item, index) => {
    const quantity = quantities[index] || 1;
    const totalPrice = item.price * quantity;

    props.addToCart({
      ...item,
      quantity,
      price: totalPrice,
    });
  };
  return (
    <div className="product-container">
      <h2>{name.toUpperCase()}</h2>
      <button className="home-btn" onClick={() => navigate("/")}>
        Home
      </button>
      <div className="product-grid">
        {list.map((item, i) => (
          <div key={i} className="product-card">
            <h4>{item.name}</h4>
            <p>Rs.{item.price}</p>
            <input
              type="number"
              min="1"
              value={quantities[i] || 1}
              onChange={(e) => handleQuantityChange(i, e.target.value)}
              className="quantity-input"
            />

            <button
              className="add-btn"
              onClick={() => handleAddToCart(item, i)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;