import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "./Head.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="text-center text-md-start">
          <Col md={3} className="mb-4">
            <h4 className="footer-brand">Lehar Footwear Limited</h4>
            <p className="footer-text">
              Bringing the best solutions to our customers with passion and
              professionalism.
            </p>
          </Col>

          <Col md={3} className="mb-4">
            <h5 className="footer-title">Contact Info</h5>
            <ul className="footer-contact list-unstyled">
              <li>
                <FaMapMarkerAlt className="me-2" />
                243, road no.6 vki Jaipur near cks hospital, Jaipur, Rajasthan ,
                india,302013
              </li>
              <li>
                <FaPhoneAlt className="me-2" />
                <a href="tel:+1234567890">+91 9929200007</a>
              </li>
              <li>
                <FaEnvelope className="me-2" />
                <a href="mailto:info@lehar.com">example@example.com</a>
              </li>
            </ul>
          </Col>

          <Col md={3} className="mb-4 text-center">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links list-unstyled">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </Col>
          <Col md={3} className="mb-4">
            <h5 className="footer-title">Follow Us</h5>
            <div className="footer-social">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaLinkedinIn />
              </a>
            </div>
          </Col>
        </Row>

        <Row className="text-center mt-4">
          <Col>
            <p className="footer-copy">
              © {new Date().getFullYear()} Lehar Footwear Limited. All Rights
              Reserved.
            </p>
            <p className="footer-copy">
              Designed By <a href="https://trade4export.com/">Trade4Export</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
