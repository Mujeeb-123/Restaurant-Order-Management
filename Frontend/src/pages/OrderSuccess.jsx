import "./OrderSuccess.css";
import { useLocation, Link } from "react-router-dom";

function OrderSuccess(){
    const location = useLocation();
    if (!location.state) {
            return (
                <div className="success-page">
                    <h2>No order found.</h2>
                    <Link to="/">
                        <button>Go to Home</button>
                    </Link>
                </div>
            );
        }

    const { order } = location.state;


    return(
        <div className="success-page">
            <h1>Order Placed Successfully!</h1>
            <h2>Order #{order.id}</h2>

            <p>
                Thank you, <b>{order.customer_name}</b>
            </p>

            <p>
                Your delicious food is being prepared.
            </p>

            <p>
                Estimated Delivery: <b>30 Minutes</b>
            </p>

            <Link to="/invoice" state={{order}}>
                <button>
                    View Invoice
                </button>
            </Link>
        
        
        </div>
    );
}

export default OrderSuccess;