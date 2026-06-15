import { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import "../css/Contact.css";
// import emailjs from "emailjs-com";


// Firebase Imports
// import { db, rtdb } from "../firebase"; 
// import { collection, addDoc, Timestamp } from "firebase/firestore";
// import { ref, push, set } from "firebase/database";

export default function Contact() {
  // const [form, setForm] = useState({ fname: "", email: "", message: "" });
  // const [loading, setLoading] = useState(false);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm({ ...form, [name]: value });
  // };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     // ✅ Save to Firestore
//     await addDoc(collection(db, "contacts"), {
//       fname: form.fname,
//       email: form.email,
//       message: form.message,
//       createdAt: Timestamp.now(),
//     });

//     // ✅ Save to Realtime Database
//     const newRef = push(ref(rtdb, "contacts"));
//     await set(newRef, {
//       fname: form.fname,
//       email: form.email,
//       message: form.message,
//       createdAt: new Date().toISOString(),
//     });

//     // ✅ Send Email via EmailJS
//     await emailjs.send(
//       "service_43t3aue",   // 🔹 replace with your EmailJS Service ID
//       "template_gso6tdt",  // 🔹 replace with your EmailJS Template ID
//       {
//         fname: form.fname,
//     email: form.email,
//     message: form.message,
//     time: new Date().toLocaleString(),
//       },
//       "e7Z_eZtSqMy9sS1mG"    // 🔹 replace with your EmailJS Public Key
//     );

//     alert("Message submitted successfully! ✅");
//     setForm({ fname: "", email: "", message: "" }); 
//   } catch (error) {
//     console.error("Error: ", error);
//     alert("❌ Something went wrong, try again.");
//   }

//   setLoading(false);
// };


  return (
    <>
      {/* Banner Section */}
      <section className="contact-banner">
        <img src="/images/contact-us.webp" alt="Contact Banner" />
        <div className="banner-overlay">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you. Let’s start a conversation.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-container">
          {/* Left Side - Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p className="subtitle">
              We’re here to answer your questions and help you grow.
            </p>

            <div className="info-box">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h3>Address</h3>
                <p>
                  <br />
                  D 150 Noida sector 51 near Manav Racha International school
                </p>
              </div>
            </div>

            <div className="info-box">
              <FaEnvelope className="icon" />
              <div>
                <h3>Email</h3>
                <p> fixitlap.in@gmail.com </p>
              </div>
            </div>

             <div className="info-box">
              <FaPhone className="icon" />
              <div>
                <h3>Phone</h3>
                <p> 8700420083 </p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          {/* <div className="contact-form-wrapper">
            <div className="form-header">
              <h3>Do You Have Any Query ?</h3>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row">
                <input
                  type="text"
                  name="fname"
                  placeholder="First Name"
                  value={form.fname}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div> */}


          {/* Right Side - Replace Form with Info Cards */}
<div className="contact-form-wrapper">
  <div className="form-header">
    <h3>We're Available For You</h3>
  </div>

  <div className="contact-form">
    
    {/* Working Hours */}
    <div className="info-card">
      <div className="info-card-icon">🕐</div>
      <div className="info-card-content">
        <h4>Working Hours</h4>
        <p>Monday – Saturday: <strong>10:00 AM – 7:00 PM</strong></p>
        <p>Sunday: <strong>Closed</strong></p>
      </div>
    </div>

    {/* Response Time */}
    <div className="info-card">
      <div className="info-card-icon">⚡</div>
      <div className="info-card-content">
        <h4>Quick Response</h4>
        <p>We typically respond within <strong>1–2 hours</strong> on working days.</p>
      </div>
    </div>

    {/* Phone */}
    <div className="info-card">
      <div className="info-card-icon">📞</div>
      <div className="info-card-content">
        <h4>Call Us</h4>
        <p><strong>+91 8700420083</strong></p>
        <p>Available during working hours</p>
      </div>
    </div>

    {/* Why Choose Us */}
    <div className="info-card">
      <div className="info-card-icon">✅</div>
      <div className="info-card-content">
        <h4>Why Choose FixItLap?</h4>
        <ul className="why-list">
         
          <li>✔ Genuine Spare Parts</li>
          <li>✔ 30-Day Repair Warranty</li>
          <li>✔ Affordable Pricing</li>
        </ul>
      </div>
    </div>

  </div>
</div>
        </div>
      </section>
    </>
  );
}
