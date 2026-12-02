import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section className="about-section">

      <motion.div
        className="about-image"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3"
          alt="Event decoration"
        />
      </motion.div>

      <motion.div
        className="about-content"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span>ABOUT EVENTORA</span>

        <h2>
          We Create Moments
          <br />
          <span>That Last Forever.</span>
        </h2>

        <p>
          At Eventora, we believe every celebration deserves
          to be extraordinary. From elegant weddings to
          professional corporate events, we bring your
          imagination to life with creativity and perfection.
        </p>

        <div className="about-stats">
          <div>
            <h3>150+</h3>
            <p>Events Organized</p>
          </div>

          <div>
            <h3>120+</h3>
            <p>Happy Clients</p>
          </div>

          <div>
            <h3>5+</h3>
            <p>Years Experience</p>
          </div>
        </div>

      </motion.div>

    </section>
  );
};

export default About;