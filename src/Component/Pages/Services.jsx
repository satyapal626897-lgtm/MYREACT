import React from "react";
import "./Services.css";
import bgVideo from "/src/assets/My/service.mp4";

const Service = () => {
  return (
    <div className="srv-page">

      {/* HERO */}
      <section className="srv-hero">

        <video className="srv-bg-video" autoPlay loop muted>
          <source src={bgVideo} type="video/mp4" />
        </video>

        <div className="srv-hero-overlay">
          <h1 className="srv-hero-title">Our Premium Services</h1>
          <p className="srv-hero-subtitle">
            Luxury hospitality designed for your comfort
          </p>
        </div>
      </section>

      {/* CARDS */}
      <section className="srv-cards">

        <div className="srv-card">
          <img src="/img/image.png" alt="Luxury Rooms" />
          <h3>Luxury Rooms</h3>
          <p>Elegant rooms with premium interiors and scenic views.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy.png" alt="WiFi" />
          <h3>High-Speed Wi-Fi</h3>
          <p>Complimentary high-speed internet throughout the hotel.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy 2.png" alt="Support" />
          <h3>24/7 Guest Support</h3>
          <p>Our staff is always available to assist you.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image.png" alt="Dining" />
          <h3>In-Room Dining</h3>
          <p>Delicious multi-cuisine meals delivered to your room.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy.png" alt="Housekeeping" />
          <h3>Daily Housekeeping</h3>
          <p>Clean and hygienic rooms maintained daily.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy 2.png" alt="Pickup" />
          <h3>Airport Pickup</h3>
          <p>Comfortable airport pickup and drop services.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy.png" alt="Laundry" />
          <h3>Laundry & Dry Cleaning</h3>
          <p>Professional laundry service throughout your stay.</p>
        </div>

        <div className="srv-card">
          <img src="/img/image copy 2.png" alt="Cab" />
          <h3>Cab & Travel Desk</h3>
          <p>Easy cab booking and travel assistance.</p>
        </div>

      </section>
    </div>
  );
};

export default Service;
