import { createContext, useState, useEffect } from "react";

export const ReservationContext = createContext();

export function ReservationProvider({ children }) {

    const [reservations, setReservations] = useState(() => {
        const saved = localStorage.getItem("reservations");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );
    }, [reservations]);

    function addReservation(reservation) {

        setReservations((prevReservations) => [
            ...prevReservations,
            reservation
        ]);

    }

    function cancelReservation(id) {

        setReservations((prevReservations) =>
            prevReservations.filter(
                (reservation) => reservation.id !== id
            )
        );

    }

    return (
        <ReservationContext.Provider
            value={{
                reservations,
                addReservation,
                cancelReservation
            }}
        >
            {children}
        </ReservationContext.Provider>
    );
}