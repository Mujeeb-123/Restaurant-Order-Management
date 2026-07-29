import { createContext, useEffect, useState } from "react";

export const OrderContext = createContext();

export function OrderProvider({ children }) {

    const [orders, setOrders] = useState(() => {

        const saved = localStorage.getItem("orders");

        return saved ? JSON.parse(saved) : [];

    });

    useEffect(() => {

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

    }, [orders]);

    function addOrder(order) {

        setOrders(prev => [
            ...prev,
            order
        ]);

    }

    function updateOrderStatus(id, status) {

        setOrders(prev =>
            prev.map(order =>
                order.orderId === id
                    ? { ...order, status }
                    : order
            )
        );

    }

    function deleteOrder(id) {

        setOrders(prev =>
            prev.filter(order => order.orderId !== id)
        );

    }

    return (

        <OrderContext.Provider
            value={{
                orders,
                addOrder,
                updateOrderStatus,
                deleteOrder
            }}
        >

            {children}

        </OrderContext.Provider>

    );

}