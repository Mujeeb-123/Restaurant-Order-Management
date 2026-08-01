import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./FoodCard.css";

function FoodCard({ food }) {
  const { cart, addToCart, decreaseQuantity } = useContext(CartContext);

  // Check if this food is already in the cart
  const cartItem = cart.find((item) => item.id === food.id);

  return (
    
    <div className="food-card">

      <img src={food.image} alt={food.name} />

      <h3>{food.name}</h3>

      <p>₹{food.price}</p>

      <div className="card-action">
        {cartItem ? (
            <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(food.id)}>-</button>

                <span>{cartItem.quantity}</span>

                <button onClick={() => addToCart(food)}>+</button>
            </div>
        ) : (
            <button
                className="add-cart-btn"
                onClick={() => addToCart(food)}
            >
                Add to Cart
            </button>
        )}
    </div>
    </div>
  );
}

export default FoodCard;