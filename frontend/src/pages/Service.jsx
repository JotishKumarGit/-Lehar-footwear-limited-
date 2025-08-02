import React from 'react';
import './Common.css';
import { FaShoePrints, FaBoxes, FaWarehouse, FaShippingFast } from 'react-icons/fa';

function Service() {

  const services = [
    {
      icon: <FaShoePrints size={40} className="text-primary" />,
      title: 'Custom Footwear Design',
      description: 'We create PU, EVA, and PVC footwear tailored to your style and brand needs.',
    },
    {
      icon: <FaBoxes size={40} className="text-success" />,
      title: 'Bulk Manufacturing',
      description: 'High-quality mass production with strict quality control and timely delivery.',
    },
    {
      icon: <FaWarehouse size={40} className="text-warning" />,
      title: 'Inventory Management',
      description: 'We handle storage and dispatch efficiently to ensure smooth operations.',
    },
    {
      icon: <FaShippingFast size={40} className="text-danger" />,
      title: 'Global Shipping',
      description: 'Fast and reliable logistics to deliver your footwear anywhere in the world.',
    },
  ];

  return (


    <section className="services-section py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-3 text-dark">Our Services</h2>
        <p className='service-description '>At Lehar Footwears, we offer a complete range of footwear manufacturing services — from design to global delivery. Whether you need PU sandals, EVA slippers, or PVC shoes, we ensure top-notch quality, timely production, and seamless service every step of the way.</p>
        <div className="row">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3 mb-4" key={index}>
              <div className="service-card h-100 text-center p-4 shadow-sm fade-in">
                <div className="mb-3">{service.icon}</div>
                <h5 className="fw-semibold mb-2">{service.title}</h5>
                <p className="text-muted">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;
