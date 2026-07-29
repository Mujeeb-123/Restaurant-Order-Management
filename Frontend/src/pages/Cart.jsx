import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const grandTotal=cart.reduce(
    (total,item)=>total+item.price*item.quantity,0
  );

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">

            <img
              src={item.image}
              alt={item.name}
            />
            <div className="cart-details">
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <div className="quantity-controls">
              <button
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => addToCart(item)}
              >
                +
              </button>
            </div>

            <p>
              Subtotal:
              ₹{item.price * item.quantity}
            </p>

            <button className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>

          </div>
          </div>
        ))
      )}
      <div className="cart-summary">
        <h2>Grand Total: ₹{grandTotal}</h2>

      {cart.length === 0 ? (
      <button disabled className="checkout-btn disabled">
          Checkout
      </button>
      ) : (
      <Link to="/checkout">
        <button className="checkout-btn">
            Checkout
        </button>
    </Link>
)}
      
      </div>
    </div>
  );
}

export default Cart;