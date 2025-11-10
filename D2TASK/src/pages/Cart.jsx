import React from "react";
import { useNavigate } from "react-router-dom";

function Cart({ cart, removeFromCart }) {
  const navigate = useNavigate();
  const total = cart.reduce(
    (sum, item) => sum + (item.price * (item.quantity || 1)),
    0
  );
  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items added yet</p>
      ) : (
        <div className="cart-items">
          {cart.map((item, i) => (
            <div key={i} className="cart-box">
              <h4>{item.name}</h4>
              <p>Price: Rs.{item.price}</p>
              <p>Quantity: {item.quantity || 1}</p>
              <p>Total: Rs.{item.price * (item.quantity || 1)}</p>

              <div className="cart-buttons">
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(i)}
                >
                  Remove
                </button>
                <button
                  className="buy-btn"
                  onClick={() =>
                    navigate("/finalpayment", {
                      state: { items: [item] }, 
                    })
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <>
          <h3 className="cart-total">Total Bill: Rs.{total}</h3>
          <button
            className="finalpayment-all-btn"
            onClick={() => navigate("/finalpayment", { state: { items: cart } })}
          >
            Checkout All
          </button>
        </>
      )}
      <br />
      <button className="back-btn" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default Cart;