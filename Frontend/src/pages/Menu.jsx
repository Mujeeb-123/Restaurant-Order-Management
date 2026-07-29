import { useState } from "react";
import FoodCard from "../components/FoodCard";
import "./Menu.css";
import { useContext } from "react";
import { FoodContext } from "../context/FoodContext";



function Menu() {
  const { foods } = useContext(FoodContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const categories = [
    "All",
    "Chicken",
    "Biryani",
    "Dosa"
  ];

  const filteredFoods = foods.filter((food) => {

    const matchesSearch =
        food.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
        category === "All" || food.category.includes(category);

    return matchesSearch && matchesCategory;

 

}); 
const sortedFoods = [...filteredFoods];
      if (sortBy === "low") {
    sortedFoods.sort((a, b) => a.price - b.price);
        }

        if (sortBy === "high") {
            sortedFoods.sort((a, b) => b.price - a.price);
        }

        if (sortBy === "az") {
            sortedFoods.sort((a, b) => a.name.localeCompare(b.name));
        }

        if (sortBy === "za") {
            sortedFoods.sort((a, b) => b.name.localeCompare(a.name));
        }
  return (
    <div className="menu-page">

      <h1>Our Menu</h1>

      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

    <div className="category-buttons">
          {categories.map((cat) => (
          <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
          ))}
        </div>

        <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
        >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="az">Name: A-Z</option>
            <option value="za">Name: Z-A</option>
        </select>

        

        


        <div className="food-container">
            {sortedFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
              />
            ))}
          </div>
    </div>
  );
}

export default Menu;