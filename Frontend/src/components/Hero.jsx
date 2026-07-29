import { Link } from "react-router-dom";
import "./Hero.css";
function Hero() {
  return (
    <section className="hero">
      <h1>Welcome to UDIPI</h1>

      <p>
        Delicious meals made with fresh ingredients.
      </p>

      <Link to="/menu">
        <button>Explore Menu</button>
      </Link>
    </section>
  );
}

export default Hero;