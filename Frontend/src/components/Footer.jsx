import "./Footer.css";
import { Link } from "react-router-dom";
import {FaUtensils } from "react-icons/fa"

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">

            <div className="logo">

            <FaUtensils />

            <span>FoodHub</span>
            
            </div>

            <div className="footer-links">

                <Link to="/">Home</Link>

                <Link to="/menu">Menu</Link>

                <Link to="/book-table">Book Table</Link>

                <Link to="/contact">Contact</Link>

            </div>

            <div className="footer-contact">

                <span>
                    <FaMapMarkerAlt /> Hyderabad
                </span>

                <span>
                    <FaPhoneAlt /> +91 9876543210
                </span>

                <span>
                    <FaEnvelope /> foodhub@gmail.com
                </span>

            </div>

            <div className="footer-social">

                <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                >
                    <FaFacebook />
                </a>

                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                >
                    <FaInstagram />
                </a>

                <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter"
                >
                    <FaTwitter />
                </a>

            </div>

            <p>
                © 2026 FoodHub. All Rights Reserved.
            </p>

        </footer>

    );

}

export default Footer;