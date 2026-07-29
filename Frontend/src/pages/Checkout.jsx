import { useState,useContext } from "react";
import "./Checkout.css";
import { useNavigate,Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";

function Checkout() {

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [email, setEmail] = useState("");
    const [payment, setPayment] = useState("Cash on Delivery");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const { cart, clearCart } = useContext(CartContext);
    const { addOrder } = useContext(OrderContext);

    if (cart.length === 0) {
    return (
        <div className="empty-checkout">
            <h2>Your Cart is Empty 🛒</h2>

            <p>
                Please add some delicious food before proceeding to checkout.
            </p>

            <Link to="/menu">
                <button className="back-menu-btn">
                    Go to Menu
                </button>
            </Link>
        </div>
        );
    }

    const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
    );

    
    

    function handleSubmit(e) {

    e.preventDefault();

    if (!name || !phone || !address || !email) {
        setError("Please fill all the fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
    setError("Please enter a valid email.");
    return;
    }

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
    setError("Please enter a valid 10-digit mobile number.");
    return;
    } 
    
    if (name.trim().length < 3) {
    setError("Name must contain at least 3 characters.");
    return;
    }

    setError("");

    const orderId =
  `FDH-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${Math.floor(10000 + Math.random()*90000)}`;

    const order = {

        orderId,

        customer: {
            name,
            email,
            phone,
            address,
            payment
        },

        items: cart,

        total,

        date: new Date().toLocaleString(),

        status: "Pending"

    };

    addOrder(order);

    clearCart();

  navigate("/success", {
      state: {
          order
      }
  });
  }
 
  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <form className="checkout-form" onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone Number</label>
        <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
        />

        <label>Delivery Address</label>
        <textarea
            rows="4"
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
        ></textarea>

        <label>Payment Method</label>

       <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit/Debit Card</option>
        </select>
        {error && <p className="error">{error}</p>}

        <button type="submit">
          Place Order
        </button>

        

      </form>
    </div>
  );
}


export default Checkout;