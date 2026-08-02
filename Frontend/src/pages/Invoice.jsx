import { useLocation, Link } from "react-router-dom";
import "./Invoice.css";

function Invoice() {

    const location = useLocation();

    if (!location.state) {
        return (
            <div className="invoice-page">
                <h2>No Invoice Found</h2>

                <Link to="/">
                    <button>Go Home</button>
                </Link>
            </div>
        );
    }

    const { order } = location.state;

    return (

        <div className="invoice-page">

            <h1>UDIPI RESTAURANT</h1>

            <h2>Invoice</h2>

            <hr />

            <p><b>Customer:</b> {order.customer_name}</p>

            <p><b>Phone:</b> {order.phone}</p>

            <p><b>Address:</b> {order.address}</p>

            <p><b>Payment:</b> {order.payment_method}</p>

            <p><b>Date:</b> {new Date(order.created_at).toLocaleString()}</p>

            <hr />

            <h3>Ordered Items</h3>

            {
                order.items.map((item) => (

                    <div
                        key={item.food}
                        className="invoice-item"
                    >

                        <span>{item.food_name}</span>

                        <span>
                            {item.quantity} × ₹{item.price}
                        </span>

                        <span>
                            ₹{item.price * item.quantity}
                        </span>

                    </div>

                ))
            }

            <hr />

            <h2>
                Grand Total : ₹{order.total}
            </h2>

        </div>

    );
}

export default Invoice;