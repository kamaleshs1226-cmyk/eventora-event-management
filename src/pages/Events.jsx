import React, { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Events.css";

const events = [
  {
    id: 1,
    title: "Royal Wedding Celebration",
    category: "Wedding",
    date: "December 15, 2026",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    id: 2,
    title: "Dream Birthday Party",
    category: "Birthday",
    date: "December 20, 2026",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d",
  },
  {
    id: 3,
    title: "Business Excellence Summit",
    category: "Corporate",
    date: "December 25, 2026",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
  },
  {
    id: 4,
    title: "Elegant Engagement",
    category: "Wedding",
    date: "January 05, 2027",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
  },
  {
    id: 5,
    title: "Colorful Birthday Bash",
    category: "Birthday",
    date: "January 12, 2027",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3",
  },
  {
    id: 6,
    title: "Corporate Annual Meet",
    category: "Corporate",
    date: "January 20, 2027",
    location: "Chennai, India",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2",
  },
];

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Wedding", "Birthday", "Corporate"];

  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((event) => event.category === activeCategory);

  return (
    <section className="events-section">

      <div className="events-heading">
        <span>OUR EXPERIENCE</span>
        <h1>Explore Our <span>Events</span></h1>
        <p>
          Discover the celebrations and experiences
          that we bring to life.
        </p>
      </div>

      <div className="event-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="events-grid">

        {filteredEvents.map((event, index) => (
          <motion.div
            className="event-card"
            key={event.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >

            <div className="event-image">
              <img src={event.image} alt={event.title} />
              <span>{event.category}</span>
            </div>

            <div className="event-info">
              <h2>{event.title}</h2>

              <p>
                <CalendarDays size={16} />
                {event.date}
              </p>

              <p>
                <MapPin size={16} />
                {event.location}
              </p>

              <Link to="/booking">
                Book Similar Event <ArrowUpRight size={17} />
              </Link>
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
};

export default Events;