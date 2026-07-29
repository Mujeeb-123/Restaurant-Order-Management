import { useContext } from "react";
import { FoodContext } from "../context/FoodContext";
import FoodCard from "./FoodCard";
import "./FeaturedFoods.css";

function FeaturedFoods() {

    const { foods } = useContext(FoodContext);

    return (
        <section className="featured-foods">

            <h2>Featured Dishes</h2>

            <div className="food-container">
                {foods.map((food) => (
                    <FoodCard
                        key={food.id}
                        food={food}
                    />
                ))}
            </div>

        </section>
    );
}

export default FeaturedFoods;