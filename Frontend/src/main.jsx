import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { CartProvider } from "./context/CartContext";
import { FoodProvider } from "./context/FoodContext";
import { ReservationProvider } from "./context/ReservationContext";
import { OrderProvider } from "./context/OrderContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <FoodProvider>
        <ReservationProvider>
          <OrderProvider>
            <App />
          </OrderProvider>
        </ReservationProvider>
      </FoodProvider>
    </CartProvider>
  </StrictMode>
);