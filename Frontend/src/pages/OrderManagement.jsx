import "./OrderManagement.css";
import { useEffect, useState } from "react";

function OrderManagement() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/api/orders/")
            .then(res => res.json())
            .then(data => {
                setOrders(data);
            })
            .catch(error => {
                console.error(error);
            });

    }, []);

    const [search, setSearch] = useState("");

    const filteredOrders = orders.filter(order =>
        order.customer_name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    async function handleDelete(id) {

        if (!window.confirm("Delete this order?"))
            return;

        await fetch(
            `http://127.0.0.1:8000/api/orders/${id}/`,
            {
                method: "DELETE"
            }
        );

        setOrders(
            orders.filter(order => order.id !== id)
        );

    }

    async function updateStatus(order, status) {

        const response = await fetch(

            `http://127.0.0.1:8000/api/orders/${order.id}/`,

            {

                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: status

                })

            }

        );

        const updatedOrder = await response.json();

        setOrders(

            orders.map(o =>
                o.id === updatedOrder.id
                    ? updatedOrder
                    : o

            )

        );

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

                            <tr key={order.id}>

                                <td>{order.id}</td>

                                <td>{order.customer_name}</td>

                                <td>{order.phone}</td>

                                <td>{order.items.length}</td>

                                <td>₹{order.total}</td>

                                <td>{new Date(order.created_at).toLocaleString()}</td>

                                <td>

                                    <select

                                        value={order.status}

                                        onChange={(e) =>
                                            updateStatus(
                                                order,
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
                                            handleDelete(order.id)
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