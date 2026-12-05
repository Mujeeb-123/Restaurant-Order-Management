import "./Contact.css";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope
} from "react-icons/fa";

function Contact() {

    return (

        <div className="contact-page">

            <div className="contact-card">

                <h1>Contact Us</h1>

                <p className="contact-text">

                    We'd love to hear from you.
                    Feel free to contact us anytime.

                </p>

                <div className="contact-info">

                    <a
                        href="https://maps.google.com/?q=Hyderabad"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaMapMarkerAlt />

                        <span>
                            Madanapalli, ANDHRA PRADESH
                        </span>

                    </a>

                    <a href="tel:+919876543210">

                        <FaPhoneAlt />

                        <span>
                            +91 9876543210
                        </span>

                    </a>

                    <a href="mailto:restaurant@gmail.com">

                        <FaEnvelope />

                        <span>
                            foodhub@gmail.com
                        </span>

                    </a>

                </div>

            </div>

        </div>

    );

}

export default Contact;