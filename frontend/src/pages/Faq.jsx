import React from 'react';
import { Accordion, Container } from 'react-bootstrap';
import './Common.css';

const faqs = [
  {
    question: "What materials is the product made from?",
    answer: "Our product is made from high-quality, eco-friendly materials that ensure durability and safety.",
  },
  {
    question: "Is the product covered by a warranty?",
    answer: "Yes, all our products come with a one-year limited warranty against manufacturing defects.",
  },
  {
    question: "How do I care for and clean the product?",
    answer: "You can clean the product with a damp cloth and mild detergent. Avoid using harsh chemicals or abrasives.",
  },
  {
    question: "Does the product come in different sizes or colors?",
    answer: "Yes, our product is available in multiple sizes and colors to suit your preferences.",
  },
  {
    question: "Is assembly required for this product?",
    answer: "Some models require minimal assembly, which can be completed easily with the included instructions.",
  },
  {
    question: "Can I use the product outdoors?",
    answer: "Yes, the product is designed to be weather-resistant and suitable for outdoor use.",
  },
  {
    question: "Are there any safety precautions I should be aware of?",
    answer: "Please follow the user manual for safety guidelines and keep the product away from extreme heat or flames.",
  },
  {
    question: "What is the estimated delivery time for this product?",
    answer: "Delivery typically takes 5-7 business days, depending on your location.",
  },
  {
    question: "Can I return or exchange the product if I’m not satisfied?",
    answer: "Absolutely! We offer a 30-day return and exchange policy with no questions asked.",
  },
  {
    question: "Do you offer discounts for bulk orders?",
    answer: "Yes, please contact our sales team for information on bulk pricing and discounts.",
  },
];


const Faq = () => {


  return (

    <div className="faq-section">
      <Container>
        <h2 className="text-center text-white mb-5">Frequently Asked Questions</h2>
        <Accordion defaultActiveKey="0" className="faq-accordion">
          {faqs.map((faq, idx) => (
            <Accordion.Item eventKey={idx.toString()} key={idx}>
              <Accordion.Header>{faq.question}</Accordion.Header>
              <Accordion.Body>{faq.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </div>
  );
};

export default Faq;
