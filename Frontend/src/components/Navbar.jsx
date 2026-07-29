import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaUtensils } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {

    const { cart } = useContext(CartContext);

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (

        <nav className="navbar">

            <div className="logo">

                <FaUtensils />

                <span>FoodHub</span>

            </div>

            <ul>

                <li>
                    <NavLink to="/">
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/menu">
                        Menu
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/book-table">
                        Reserve Table
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/contact">
                        Contact
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin">
                        Admin
                    </NavLink>
                </li>

                <li>

                    <NavLink
                        to="/cart"
                        className="cart-link"
                    >

                        <FaShoppingCart size={22}/>

                        {totalItems > 0 && (

                            <span className="cart-badge">

                                {totalItems}

                            </span>

                        )}

                    </NavLink>

                </li>

            </ul>

        </nav>

    );

}

export default Navbar;