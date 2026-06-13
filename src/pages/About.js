// About.js
import React from "react";
import "../css/About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Banner Section */}
      <div className="about-banner">
        <img src="/images/about-page.webp" alt="About Us Banner" />
        <div className="banner-text">
          <h1>About Us</h1>
          <p>Reliable Laptop Repairs & Smart Security Solutions</p>
        </div>
      </div>

      {/* About Content */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
         At Fixitlap, we are committed to delivering reliable laptop repair and advanced CCTV security solutions for homes, businesses, and offices. Our experienced technicians combine technical expertise with quality service to ensure every repair and installation is completed with precision. From fixing everyday laptop issues to designing complete surveillance systems, we focus on providing dependable, affordable, and customer-first solutions you can trust..
        </p>
      </section>

   

      {/* Services Section */}
      <section className="services">
        <h2>What We Do</h2>
        <div className="service-cards">
          <div className="card">
            <img src="/images/Computer.jpeg" alt="Service 1" />
            <h4>Computer Repair</h4>
            <p>
              Fast and reliable repairs for all laptop and desktop issues.
            </p>
          </div>
          <div className="card">
            <img src="/images/Networking.jpeg" alt="Service 2" />
            <h4>Networking</h4>
            <p>Secure and reliable network setup for homes and businesses..</p>
          </div>
          <div className="card">
            <img src="/images/customer-support.webp" alt="Service 3" />
            <h4>Customer Support</h4>
            <p>
              24/7 dedicated support to ensure your success every step of the
              way.
            </p>
          </div>
        </div>
      </section>


     
    </div>
  );
}
