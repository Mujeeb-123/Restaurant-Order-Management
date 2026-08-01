import { useEffect, useState } from "react";
import "./ReservationManagement.css";

function ReservationManagement() {

    const [reservations, setReservations] = useState([]);
    const [search, setSearch] = useState("");
    useEffect(() => {

        fetch("http://127.0.0.1:8000/api/reservations/")
            .then(res => res.json())
            .then(data => {
                setReservations(data);
            })
            .catch(error => {
                console.error(error);
            });

    }, []);

    const filteredReservations = reservations.filter((booking) =>
        booking.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    async function handleCancel(booking) {

        if (!window.confirm("Cancel this reservation?"))
            return;
        const response = await fetch(
            `http://127.0.0.1:8000/api/reservations/${booking.id}/`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: "Cancelled"
                })
            }
        );
        const updatedReservation = await response.json();
        setReservations(
            reservations.map(r =>
                r.id === updatedReservation.id
                    ? updatedReservation
                    : r
            )
        );
    }

    async function updateReservationStatus(booking, status) {
        const response = await fetch(
            `http://127.0.0.1:8000/api/reservations/${booking.id}/`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status
                })
            }
        );
        const updatedReservation = await response.json();
        setReservations(
            reservations.map(r =>
                r.id === updatedReservation.id
                    ? updatedReservation
                    : r
            )
        );
    }

    return (

        <div className="reservation-page">

            <h1>Reservation Management</h1>

            <p className="reservation-count">
                Total Reservations : {filteredReservations.length}
            </p>

            <input
                type="text"
                placeholder="🔍 Search customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
            />

            {filteredReservations.length === 0 ? (

                <h2 className="no-reservation">
                    No Reservations Found
                </h2>

            ) : (

                <div className="reservation-list">

                    {filteredReservations.map((booking) => (

                        <div
                            key={booking.id}
                            className="reservation-card"
                        >

                            <div className="reservation-header">

                                <h2>
                                    {booking.name}
                                </h2>

                               <span className={`status ${booking.status.toLowerCase()}`}>
                                    {booking.status}
                               </span>

                            </div>

                            <p>
                                <strong>Email :</strong>{" "}
                                {booking.email}
                            </p>

                            <p>
                                <strong>Phone :</strong>{" "}
                                {booking.phone}
                            </p>

                            <p>
                                <strong>Date :</strong>{" "}
                                {booking.date}
                            </p>

                            <p>
                                <strong>Time :</strong>{" "}
                                {booking.time}
                            </p>

                            <p>
                                <strong>Guests :</strong>{" "}
                                {booking.guests}
                            </p>

                            <p>
                                <strong>Special Request :</strong>{" "}
                                {booking.special_request || "None"}
                            </p>

                            <div className="reservation-actions">

                                <button
                                    className="confirm-btn"
                                    onClick={() =>
                                        updateReservationStatus(
                                            booking,
                                            "Confirmed"
                                        )
                                    }
                                >
                                    Confirm
                                </button>

                                <button
                                    className="cancel-btn"
                                    onClick={() =>
                                        updateReservationStatus(
                                            booking,
                                            "Cancelled"
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default ReservationManagement;