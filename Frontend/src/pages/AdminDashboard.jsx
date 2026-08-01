import { Link } from "react-router-dom";
import { useContext } from "react";

import { FoodContext } from "../context/FoodContext";
import { ReservationContext } from "../context/ReservationContext";
import { OrderContext } from "../context/OrderContext";

import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";


function AdminDashboard() {

    const navigate = useNavigate();

    function handleLogout() {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        navigate("/admin");
    }
    const { foods } = useContext(FoodContext);

    const { reservations } = useContext(ReservationContext);

    const { orders } = useContext(OrderContext);


    const totalFoods = foods.length;

    const totalReservations = reservations.length;

    const totalOrders = orders.length;

    const totalRevenue = orders.reduce(
        (sum, order) => sum + order.total,
        0
    );

    return (

    <div className="admin-dashboard">

        <div className="dashboard-header">

        <h1>Admin Dashboard</h1>

        <button
            className="logout-btn"
            onClick={handleLogout}
        >
            Logout
        </button>
        </div>

        {/* Statistics */}

        <div className="stats-grid">

            <div className="stat-card">

                <h2>🍕</h2>

                <h3>{totalFoods}</h3>

                <p>Total Foods</p>

            </div>

            <div className="stat-card">

                <h2>📅</h2>

                <h3>{totalReservations}</h3>

                <p>Reservations</p>

            </div>

            <div className="stat-card">

                <h2>🛒</h2>

                <h3>{totalOrders}</h3>

                <p>Total Orders</p>

            </div>

            <div className="stat-card">

                <h2>💰</h2>

                <h3>₹{totalRevenue}</h3>

                <p>Total Revenue</p>

            </div>

        </div>

        <h2 className="section-title">
            Quick Actions
        </h2>

        <div className="dashboard-grid">

            <Link to="/admin/foods" className="admin-card">

       
                <div className="card-content">

                    <h2>Manage Foods</h2>

                    <p>Add • Edit • Delete Menu Items</p>

                </div>

            </Link>

            <Link to="/admin/reservations" className="admin-card">

                <div className="card-content">

                    <h2>Reservations</h2>

                    <p>View & Cancel Table Bookings</p>

                </div>

            </Link>

            <Link to="/admin/orders" className="admin-card">



                <div className="card-content">

                    <h2>Order Management</h2>

                    <p>Track Customer Orders</p>

                </div>

            </Link>

        </div>

    </div>

        );

}

export default AdminDashboard;