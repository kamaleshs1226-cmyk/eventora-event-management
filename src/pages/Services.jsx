import React from "react";
import { motion } from "framer-motion";
import { Heart, Cake, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import "./Services.css";

const services = [
  {
    id: 1,
    title: "Wedding Events",
    description:
      "Beautifully planned weddings with elegant decorations and unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552",
    icon: Heart,
  },
  {
    id: 2,
    title: "Birthday Celebrations",
    description:
      "Creative birthday celebrations designed to make every moment special.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d",
    icon: Cake,
  },
  {
    id: 3,
    title: "Corporate Events",
    description:
      "Professional corporate events, conferences and business celebrations.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865",
    icon: BriefcaseBusiness,
  },
];

const Services = () => {
  return (
    <section className="services-section">

      <div className="services-heading">
        <span>WHAT WE OFFER</span>
        <h1>
          Our <span>Services</span>
        </h1>
        <p>
          Every event deserves thoughtful planning,
          creative ideas and flawless execution.
        </p>
      </div>

      <div className="services-grid">

        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              className="service-card"
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >

              <div className="service-image">
                <img src={service.image} alt={service.title} />

                <div className="service-icon">
                  <Icon size={24} />
                </div>
              </div>

              <div className="service-info">
                <h2>{service.title}</h2>

                <p>{service.description}</p>

                <a href="/booking">
                  Book Your Event <ArrowUpRight size={18} />
                </a>
              </div>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
};

export default Services;