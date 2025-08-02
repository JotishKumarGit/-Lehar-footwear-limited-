
import React from 'react';
import { Carousel, Container } from 'react-bootstrap';
import './Common.css';

const testimonials = [
  {
    name: "Emily R.",
    role: "Marketing Manager",
    feedback: "This platform completely transformed our workflow. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "John D.",
    role: "Product Designer",
    feedback: "Elegant, efficient, and easy to use. I'm beyond satisfied.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Sarah W.",
    role: "Freelancer",
    feedback: "Customer support is outstanding, and the results speak for themselves.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonial = () => {
  return (
    <div className="testimonial-section">
      <Container>
        <h2 className="text-center text-white mb-5">What Our Clients Say</h2>
        <Carousel indicators={false} interval={5000} pause={false}>
          {testimonials.map((t, idx) => (
            <Carousel.Item key={idx}>
              <div className="testimonial text-center">
                <img src={t.image} alt={t.name} className="rounded-circle mb-4" width="100" />
                <blockquote className="blockquote text-white">
                  <p className="mb-4">“{t.feedback}”</p>
                  <footer className="blockquote-footer text-white-50">
                    {t.name}, <cite title="Source Title">{t.role}</cite>
                  </footer>
                </blockquote>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </div>
  );
};

export default Testimonial;
