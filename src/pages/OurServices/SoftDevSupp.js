import React from "react";
import "../OurServices/style/SoftDevSupp.css"; // Import the CSS file

const SoftDevSupp = () => {
  return (
    <div className="software-container">
      <h1 className="title">💻 Laptop & Desktop Services</h1>

      {/* Overview */}
      <section className="section">
        <h2 className="subtitle">🌟 Overview</h2>
        <p className="text">
          We provide professional laptop and desktop repair services to keep your devices running at their best. From hardware replacements and software installation to performance upgrades and data recovery, our experienced technicians deliver fast, reliable, and affordable solutions..
        </p>
        <img
          src="/images/software-development-and-support.jpg"
          alt="Software development"
          className="section-img"
        />
      </section>

      {/* Services */}
      <section className="section">
        <h2 className="subtitle">🛠 Our Services</h2>
        <div className="card-grid">
          <div className="card">
            Laptop & Desktop Repair
          </div>
          <div className="card">SSD & RAM Upgrades</div>
          <div className="card">Windows Installation & Software Setup</div>
          <div className="card">Virus Removal & Data Recovery</div>
          <div className="card">CCTV Installation & Maintenance</div>
          <div className="card">Networking Solutions</div>
        </div>
      </section>

      {/* Technologies */}
     

      {/* Contact */}
      <section className="section contact">
        <h2 className="subtitle">📞 Get in Touch</h2>
        <p className="text">
          Need a laptop repair, CCTV installation, or networking solution? Our
    experienced technicians are ready to provide fast, reliable, and
    affordable services for your home or business. Contact us today for a
    free consultation or service quote. 🚀
        </p>
        <a href="/contact" className="btn">
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default SoftDevSupp;
