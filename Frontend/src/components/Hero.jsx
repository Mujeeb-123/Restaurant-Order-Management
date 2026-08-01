import "./Hero.css";
import heroImage from "../assets/background.jpg";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section
            className="hero"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="hero-overlay">

                <div className="hero-content">

                    <h1>
                        Crafted with Passion.<br />
                        Served with Perfection.
                    </h1>

                    <p>
                        Fresh ingredients, authentic flavors, and unforgettable dining.
                    </p>

                    <div className="hero-buttons">

                        <Link to="/menu">
                            <button className="hero-btn">
                                🍽 Explore Menu
                            </button>
                        </Link>

                        <Link to="/book-table">
                            <button className="hero-btn secondary-btn">
                                Book Table
                            </button>
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Hero;