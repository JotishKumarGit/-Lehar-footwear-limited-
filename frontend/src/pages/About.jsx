

import React from 'react';
import './Common.css';
import aboutImage from '../assets/basic_img_about.jpg'; 

function About() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Image Section */}
          <div className="col-lg-6 mb-4 mb-lg-0 animate-left">
            <img src={aboutImage} alt="About Us" className="img-fluid rounded shadow" style={{height:'100%'}} />
          </div>

          {/* Text Section */}
          <div className="col-lg-6 animate-right">
            <h2 className="section-title mb-4">About Us</h2>
            <p className="lead">
              At <strong>Lehar Footwears</strong>, we blend quality craftsmanship with stylish designs to deliver comfort and durability in every step.
            </p>
            <p>
              Established in 2003, our mission is to make fashionable footwear affordable and accessible. We pride ourselves on innovation, ethics, and long-lasting customer trust.
            </p>
            <a href="#contact" className="btn btn-primary mt-3">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
