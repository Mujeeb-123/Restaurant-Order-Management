import { useState } from "react";
import "./TableBooking.css";

function TableBooking(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [guests, setGuests] = useState("2");
    const [request, setRequest] = useState("");
    const [error, setError] = useState("");


    //Handle Submit

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name || !email || !phone || !date || !time) {
            setError("Please fill all the required fields.");
            return;
        }

        if (name.trim().length < 3) {
            setError("Name must contain at least 3 characters.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email.");
            return;
        }

        const phonePattern = /^[6-9]\d{9}$/;

        if (!phonePattern.test(phone)) {
            setError("Please enter a valid 10-digit mobile number.");
            return;
        }

        setError("");

        //Booking Id
        const bookingId =
        `TB-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${Math.floor(10000 + Math.random()*90000)}`;

        const reservationData = {

            name,

            email,

            phone,

            date,

            time,

            guests: Number(guests),

            special_request: request,

            status: "Pending"

        };

        try {

            const response = await fetch(

                "http://127.0.0.1:8000/api/reservations/",

                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(reservationData)

                }

            );

            if (!response.ok) {

                const errorData = await response.json();

                console.log(errorData);

                setError("Reservation failed.");

                return;

            }

            alert("Table Reserved Successfully!");

            setName("");
            setEmail("");
            setPhone("");
            setDate("");
            setTime("");
            setGuests("2");
            setRequest("");

        }
        catch (error) {

            console.error(error);

            setError("Server Error");

        }

            addReservation(booking);


            setName("");
            setEmail("");
            setPhone("");
            setDate("");
            setTime("");
            setGuests("2");
            setRequest("");

            alert("Table Reserved Successfully!");

    }

        const today = new Date().toISOString().split("T")[0];
    //Return

    return(
        <div className="booking-page">
            <h1>Reserve Your Table</h1>

            <form className="booking-form" onSubmit={handleSubmit}>

                <label>Full Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Phone Number</label>
                <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <label>Booking Date</label>
                <input
                    type="date"
                    value={date}
                    min={today}
                    onChange={(e) => setDate(e.target.value)}
                />

                <label>Booking Time</label>
                <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                />

                <label>Number of Guests</label>
                <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6</option>
                    <option>7</option>
                    <option>8</option>
                </select>

                <label>Special Request</label>
                <textarea
                    rows="4"
                    placeholder="Birthday, Anniversary, etc. (Optional)"
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                />

                {error && <p className="error">{error}</p>}

                <button className="booking-btn" type="submit">
                    Reserve Table
                </button>

            </form>
        </div>
    );
}

export default TableBooking;