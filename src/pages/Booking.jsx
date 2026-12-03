
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import "./Booking.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guests: "",
    location: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          guests: Number(formData.guests),
        }),
      });

      if (!response.ok) {
        throw new Error(`Booking submission failed: ${response.status}`);
      }

      const result = await response.json();

      console.log("Saved Booking:", result);

      alert("Your booking request has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        eventDate: "",
        guests: "",
        location: "",
        message: "",
      });
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Unable to submit your booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="booking-section">
      <motion.div
        className="booking-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="booking-heading">
          <CalendarDays size={40} />
          <h1>Book Your Event</h1>
          <p>Let's create something unforgettable together.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="booking-grid">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
            >
              <option value="">Select Event Type</option>
              <option value="Wedding">Wedding</option>
              <option value="Birthday">Birthday</option>
              <option value="Corporate">Corporate Event</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
            />

            <input
              type="number"
              name="guests"
              placeholder="Expected Guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="text"
            name="location"
            placeholder="Event Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Tell us about your event..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Booking Request"}
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default Booking;