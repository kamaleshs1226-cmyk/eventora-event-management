import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

function MainWebsite() {
  return (
    <>
      <Navbar />

      <main>
        <div id="home">
          <Home />
        </div>

        <div id="about" className="scroll-section">
          <About />
        </div>

        <div id="services" className="scroll-section">
          <Services />
        </div>

        <div id="events" className="scroll-section">
          <Events />
        </div>

        <div id="gallery" className="scroll-section">
          <Gallery />
        </div>

        <div id="booking" className="scroll-section">
          <Booking />
        </div>

        <div id="contact" className="scroll-section">
          <Contact />
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <Routes>
      {/* Public Website */}
      <Route path="/" element={<MainWebsite />} />

      {/* Private Admin Entry */}
      <Route path="/admin" element={<Admin />} />

      {/* Redirect Unknown Pages */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;