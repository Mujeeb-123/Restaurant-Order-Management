import { useContext, useState } from "react";
import { ReservationContext } from "../context/ReservationContext";
import "./ReservationManagement.css";

function ReservationManagement() {

    const { reservations, cancelReservation } = useContext(ReservationContext);

    const [search, setSearch] = useState("");

    const filteredReservations = reservations.filter((booking) =>
        booking.customer.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function handleCancel(id) {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this reservation?"
        );

        if (confirmCancel) {
            cancelReservation(id);
        }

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
                                    {booking.customer.name}
                                </h2>

                                <span className="status confirmed">
                                    Confirmed
                                </span>

                            </div>

                            <p>
                                <strong>Booking ID :</strong>{" "}
                                {booking.bookingId}
                            </p>

                            <p>
                                <strong>Email :</strong>{" "}
                                {booking.customer.email}
                            </p>

                            <p>
                                <strong>Phone :</strong>{" "}
                                {booking.customer.phone}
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
                                {booking.request || "None"}
                            </p>

                            <button
                                className="cancel-btn"
                                onClick={() =>
                                    handleCancel(booking.id)
                                }
                            >
                                Cancel Reservation
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default ReservationManagement;