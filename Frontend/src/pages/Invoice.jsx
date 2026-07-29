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

            <p><b>Order ID:</b> {order.orderId}</p>

            <p><b>Customer:</b> {order.customer.name}</p>

            <p><b>Phone:</b> {order.customer.phone}</p>

            <p><b>Address:</b> {order.customer.address}</p>

            <p><b>Payment:</b> {order.customer.payment}</p>

            <p><b>Date:</b> {order.date}</p>

            <hr />

            <h3>Ordered Items</h3>

            {
                order.items.map((item) => (

                    <div
                        key={item.id}
                        className="invoice-item"
                    >

                        <span>{item.name}</span>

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