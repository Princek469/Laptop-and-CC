import React, { useState, useEffect } from "react";

export default function Home() {
  const images = [
    "/images/It-support.jpeg",
    "/images/image.jpeg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change image every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <>
      {/* Banner Carousel */}
      <section className="banner">
        <img
          src={images[currentIndex]}
          alt="Carousel"
          className="banner-image"
        />

        <a  class="whats-app" href="https://wa.me/918588805295" target="_blank" rel="noopener noreferrer">
    <i class="fab fa-whatsapp my-float"></i>
</a>

  <a  class="phone" href="tel:+918588805295" target="_blank">
    <i class="fas fa-phone-alt my-float"></i>
</a>

        {/* Prev Button */}
        <button onClick={handlePrev} className="carousel-btn prev-btn">
          ❮
        </button>

        {/* Next Button */}
        <button onClick={handleNext} className="carousel-btn next-btn">
          ❯
        </button>

        {/* Dots Indicator */}
        <div className="carousel-dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <p className="service-paragraph">
           We provide professional laptop and desktop repairs, CCTV installation,
    networking solutions, hardware upgrades, software support, and data
    recovery services. Our experienced technicians are committed to delivering
    reliable, affordable, and high-quality solutions for homes and businesses..
        </p>
        <div className="cards-container">
          <div className="card" data-aos="fade-up">
            <img
              src="/images/It-supports.jpeg"
              alt="IT Support"
              className="service-img"
            />
            <h3>IT Support</h3>
            <p>We provide modern, reliable, and scalable IT solutions...</p>
          </div>
          <div className="card" data-aos="fade-up" data-aos-delay="100">
            <img
              src="/images/CC-TV.jpeg"
              alt="Learning"
              className="service-img"
            />
            <h3>Cctv services</h3>
            <p>Empowering individuals through customized training programs...</p>
          </div>
        </div>
      </section>
    </>
  );
}
