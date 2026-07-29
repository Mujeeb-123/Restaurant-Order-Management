import { createContext, useState, useEffect } from "react";

export const FoodContext = createContext();

export function FoodProvider({ children }) {

    const [foods, setFoods] = useState([]);

    async function loadFoods() {
        try {
            const response = await fetch("http://127.0.0.1:8000/api/foods/");
            const data = await response.json();
            setFoods(data);
        } catch (error) {
            console.error("Error fetching foods:", error);
        }
    }

    useEffect(() => {
        loadFoods();
    }, []);


    async function addFood(newFood) {

        const formData = new FormData();

        formData.append("name", newFood.name);
        formData.append("price", newFood.price);
        formData.append("category", newFood.category);
        formData.append("description", newFood.description || "");
        formData.append("available", true);

        if (newFood.image) {
            formData.append("image", newFood.image);
        }

        await fetch("http://127.0.0.1:8000/api/foods/", {
            method: "POST",
            body: formData,
        });

        loadFoods();
    }

    async function updateFood(updatedFood) {

        const formData = new FormData();

        formData.append("name", updatedFood.name);
        formData.append("description", updatedFood.description);
        formData.append("price", updatedFood.price);
        formData.append("category", updatedFood.category);
        formData.append("available", true);

        if (updatedFood.image instanceof File) {
            formData.append("image", updatedFood.image);
        }

        try {

            await fetch(
                `http://127.0.0.1:8000/api/foods/${updatedFood.id}/`,
                {
                    method: "PUT",
                    body: formData,
                }
            );

            loadFoods();

        } catch (error) {
            console.error("Error updating food:", error);
        }

    }

    async function deleteFood(id) {

        try {

            await fetch(`http://127.0.0.1:8000/api/foods/${id}/`, {
                method: "DELETE",
            });

            loadFoods();

        } catch (error) {
            console.error("Error deleting food:", error);
        }

    }

    return (

        <FoodContext.Provider
            value={{
                foods,
                addFood,
                updateFood,
                deleteFood
            }}
        >
            {children}
        </FoodContext.Provider>

    );

}