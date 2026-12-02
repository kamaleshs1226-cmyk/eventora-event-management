import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Home.css";

const Home = () => {
  return (
    <section className="home-hero">

      <div className="hero-overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <span className="hero-tag">
          WELCOME TO EVENTORA
        </span>

        <h1>
          Creating Moments,
          <br />
          <span>Crafting Memories.</span>
        </h1>

        <p>
          We transform your special occasions into
          unforgettable experiences through creativity,
          passion and perfection.
        </p>

        <div className="hero-buttons">

          <a href="/booking" className="hero-primary">
            Plan Your Event <ArrowRight size={18} />
          </a>

          <a href="/services" className="hero-secondary">
            Explore Services
          </a>

        </div>

      </motion.div>

      <div className="hero-bottom">
        <span>WEDDINGS</span>
        <span>CORPORATE EVENTS</span>
        <span>CELEBRATIONS</span>
      </div>

    </section>
  );
};

export default Home;