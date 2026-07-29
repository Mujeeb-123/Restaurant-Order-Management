import { useContext, useState } from "react";
import { OrderContext } from "../context/OrderContext";
import "./OrderManagement.css";

function OrderManagement() {

    const {
        orders,
        updateOrderStatus,
        deleteOrder
    } = useContext(OrderContext);

    const [search, setSearch] = useState("");

    const filteredOrders = orders.filter((order) =>
        order.customer.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function handleDelete(orderId) {

        const confirmDelete = window.confirm(
            "Delete this order?"
        );

        if (confirmDelete) {
            deleteOrder(orderId);
        }

    }

    return (

        <div className="orders-page">

            <h1>Order Management</h1>

            <input
                type="text"
                placeholder="🔍 Search Customer..."
                className="search-order"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="orders-table">

                <thead>

                    <tr>

                        <th>Order ID</th>

                        <th>Customer</th>

                        <th>Phone</th>

                        <th>Items</th>

                        <th>Total</th>

                        <th>Date</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredOrders.length === 0 ? (

                        <tr>

                            <td
                                colSpan="8"
                                className="no-orders"
                            >
                                No Orders Found
                            </td>

                        </tr>

                    ) : (

                        filteredOrders.map((order) => (

                            <tr key={order.orderId}>

                                <td>{order.orderId}</td>

                                <td>{order.customer.name}</td>

                                <td>{order.customer.phone}</td>

                                <td>{order.items.length}</td>

                                <td>₹{order.total}</td>

                                <td>{order.date}</td>

                                <td>

                                    <select

                                        value={order.status}

                                        onChange={(e) =>
                                            updateOrderStatus(
                                                order.orderId,
                                                e.target.value
                                            )
                                        }

                                    >

                                        <option>Pending</option>

                                        <option>Preparing</option>

                                        <option>Ready</option>

                                        <option>Delivered</option>

                                        <option>Cancelled</option>

                                    </select>

                                </td>

                                <td>

                                    <button

                                        className="delete-order"

                                        onClick={() =>
                                            handleDelete(order.orderId)
                                        }

                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default OrderManagement;