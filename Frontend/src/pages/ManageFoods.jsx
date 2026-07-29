import "./ManageFoods.css";
import { useContext, useState } from "react";
import { FoodContext } from "../context/FoodContext";

function ManageFoods() {
    const { foods, addFood,deleteFood,updateFood } = useContext(FoodContext);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState(null);


    async function handleAddFood() {

    setError("");

    // Validation
    if (!name || !price || !category || !image) {
        setError("Please fill all the fields.");
        return;
    }

    if (Number(price) <= 0) {
        setError("Price must be greater than 0.");
        return;
    }

    if (name.trim().length < 3) {
        setError("Food name must contain at least 3 characters.");
        return;
    }

    if (category.trim().length < 3) {
        setError("Category name is too short.");
        return;
    }

    if (description.trim().length < 5) {
        setError("Description is too short.");
        return;
    }


    const newFood = {

        id: editingId ?? Date.now(),

        name,

        description,

        price: Number(price),

        category: category.trim(),

        image



    };

    if (editingId === null) {
        await addFood(newFood);
    } else {
        await updateFood(newFood);
    }

    // Reset Form
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setImage("");
    setError("");
}

    //Handle Edit
    function handleEdit(food) {

        setEditingId(food.id);

        setName(food.name);

        setDescription(food.description);

        setPrice(food.price);

        setCategory(food.category);

        setImage(food.image);

    }

    return (
        <div className="manage-foods">

            <h1>Food Management</h1>

        <div className="food-form">
        <input
            type="text"
            placeholder="Food Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />

        <textarea
            placeholder="Food Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />

        <input
            type="number"
            placeholder="Price"
            value={price}
            min="1"
            onChange={(e) => setPrice(e.target.value)}
        />

        <input
            type="text"
            placeholder="Categories (Pizza, Chicken, Snacks)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
        />

        <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
        />


        {error && <p className="error">{error}</p>}

            <button
                className="add-food-btn"
                onClick={handleAddFood}
            >
                {editingId === null ? "+ Add Food" : "✔ Update Food"}
            </button>
        </div>

        <div className="food-list">

            {foods.map((food) => (

                <div className="food-item" key={food.id}>

    {food.image && (
        <img src={food.image} alt={food.name} />
    )}

    <div className="food-content">

        <h3>{food.name}</h3>

        <span className="price-tag">
            ₹{food.price}
        </span>

       <div className="category-tags">

            <span className="category-tag">
                {food.category}
            </span>

        </div>

        <div className="food-buttons">

            <button
                className="edit-btn"
                onClick={() => handleEdit(food)}
            >
                Edit
            </button>

            <button
                className="delete-btn"
                onClick={() => {

                    const confirmDelete = window.confirm(
                        `Delete "${food.name}"?`
                    );

                    if (confirmDelete) {
                        deleteFood(food.id);
                    }

                }}
            >
                Delete
            </button>

        </div>

    </div>

</div>

    ))}

        </div>

        </div>
    );
}

export default ManageFoods;