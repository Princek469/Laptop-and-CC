import React, { useState, useEffect } from "react";
import "../css/Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile nav
  const [openMenus, setOpenMenus] = useState({}); // track open submenus
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  // detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // toggle submenu (only in mobile)
  const toggleMenu = (menu) => {
    if (!isMobile) return; // desktop uses hover only
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  // close mobile nav on link click
  const handleLinkClick = () => {
    setIsOpen(false);
    setOpenMenus({});
  };

  return (
    <nav className="navbar-container">
      {/* Logo */}
      <div className="brand">
        <a href="/">
          <img src="/images/logo.png" alt="Logo" />
        </a>
      </div>

      {/* Hamburger */}
      <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span><span></span><span></span>
      </div>

      {/* Navbar */}
      <div className={`navbar ${isOpen ? "open" : ""}`}>
        <ul>
          <li>
            <a href="/" onClick={handleLinkClick}>Home</a>
          </li>

          {/* About */}
          <li>
            <button type="button" onClick={() => toggleMenu("about")}>
              About <span className="arrow">▼</span>
            </button>
            <ul className={openMenus["about"] ? "open" : ""}>
              <li>
                <a href="/about" onClick={handleLinkClick}>About Fixitlap</a>
              </li>
            </ul>
          </li>

          {/* Services */}
          <li>
            <button type="button" onClick={() => toggleMenu("services")}>
              Our Services <span className="arrow">▼</span>
            </button>
            <ul className={`${openMenus["services"] ? "open" : ""} list`}>
<li><a href="/softwareDev">Computer</a></li>
                  <li><a href="/itConsulting">Networking</a></li>
            

             
            </ul>
          </li>

          <li>
            <a href="/contact" onClick={handleLinkClick}>Contact Us</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
