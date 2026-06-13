import React from "react";
import "../OurServices/style/ItConsul.css"; // Import CSS file for styling

function ItConsul() {
  return (
    <div className="consulting-container">
      <h1 className="title">Networking</h1>

      {/* Overview */}
      <section className="section">
        <h2 className="subtitle">🌟 Overview</h2>
        <p className="text">
          We provide reliable networking solutions for homes, offices, and businesses. From LAN setup and Wi-Fi installation to router configuration and network troubleshooting, our experts ensure secure, stable, and high-speed connectivity..
        </p>
        <img
          src="/images/Networking.jpeg"
          alt="IT Consulting"
          className="section-img"
        />
      </section>

      {/* Services */}
     <section className="section">
  <h2 className="subtitle">Our Networking Services</h2>

  <ul className="list">
    <li>LAN & WAN Network Setup</li>
    <li>Wi-Fi Installation & Configuration</li>
    <li>Router & Switch Configuration</li>
    <li>Structured Network Cabling</li>
    <li>Network Troubleshooting & Maintenance</li>
    <li>Network Security & Performance Optimization</li>
  </ul>

  <img
    src="https://img.freepik.com/free-vector/network-engineering-concept-illustration_114360-7985.jpg"
    alt="Networking Services"
    className="section-img"
  />
</section>

      {/* Industries */}
      <section className="section">
        <h2 className="subtitle">Industries We Serve</h2>
        <div className="industry-grid">
          <div className="industry-item">Corporate Offices</div>
          <div className="industry-item">Educational Institutions</div>
          <div className="industry-item">Hospitals & Clinics</div>
          <div className="industry-item">Retail Stores</div>
          <div className="industry-item">Hotels & Restaurants</div>
          <div className="industry-item">Homes & Apartments</div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <h2 className="subtitle">Need Professional Networking Services.</h2>
        <p className="text">
          Need expert advice to transform your IT infrastructure and strategy? Our consulting experts are here to guide you every step of the way..
        </p>
        <a href="/contact" className="btn">Contact Us</a>
      </section>
    </div>
  );
}

export default ItConsul;