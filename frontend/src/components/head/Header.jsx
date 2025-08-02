import React, { useState, useRef, useEffect } from "react";
import "./Head.css";
import logo from "../../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef();

  const toggleNavbar = () => setIsOpen(!isOpen);
  const closeNavbar = () => setIsOpen(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        closeNavbar();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {/* TopBar */}
      <div className="container-fluid bg-dark text-white py-2 topbar-wrapper">
        <div className="container overflow-hidden">
          <div className="row">
            <div className="col-12">
              <div className="topbar-slide d-inline-block">
                <span className="me-4">👤 Sanjay Aggarwal </span>
                <span className="me-4">📧 example@example.com</span>
                <span className="me-4">
                  <i className="bi bi-telephone-fill me-1"></i>
                  +91 98765 43210
                </span>
                <span className="me-4">💼 CEO</span>
                <span className="me-4">
                  📍 243, road no.6 vki Jaipur near cks hospital, Jaipur,
                  Rajasthan, India, 302013
                </span>
                <span className="me-4">🌐 Lehar Footwears Limited</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg  px-3" >
        <a className="navbar-brand" href="/">
          <img src={logo} alt="Logo" width="40" height="40" />
        </a>

        {/* Toggle Button */}
        <button className="navbar-toggler" type="button" onClick={toggleNavbar}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Unified Nav Items (desktop + mobile) */}
        <div
          ref={drawerRef}
          className={`navbar-collapse ${isOpen ? "show custom-drawer" : ""}`}
        >
          <ul className="navbar-nav ms-auto text-center text-lg-start">
            <li className="nav-item">
              <a className="nav-link" href="/" onClick={closeNavbar}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about" onClick={closeNavbar}>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#service" onClick={closeNavbar}>Service</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#product" onClick={closeNavbar}>Product</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact" onClick={closeNavbar}>Contact</a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Header;
