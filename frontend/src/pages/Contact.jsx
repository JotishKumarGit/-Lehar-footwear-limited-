import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import "./Common.css";

const Contact = ({ selectedProduct }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const { name, email, message } = formData;

    const phone = "+919929200007";
    const productTitle = selectedProduct?.title || "N/A";
    const text = `Product: ${productTitle}\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const WaLink = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(WaLink, "_blank");
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setValidated(false);
  };

  return (
    <div className="contact-section">
      <Container>
        <h2 className="text-center text-white mb-4">Contact Us</h2>
        <p className="text-center text-white-50 mb-5">
          We'd love to hear from you! Fill out the form below and we'll get in
          touch soon.
        </p>

        <Form
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
          className="contact-form"
        >
          <Row>
            <Col md={6}>
              <Form.Group controlId="formName" className="mb-3">
                <Form.Control
                  required
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">
                  Please enter your name.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formEmail" className="mb-3">
                <Form.Control
                  required
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">
                  Please enter a valid email.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Form.Group controlId="formMessage" className="mb-4">
            <Form.Control
              required
              as="textarea"
              rows={4}
              placeholder="Your Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid">
              Please write a message.
            </Form.Control.Feedback>
          </Form.Group>
          <div className="text-center">
            <Button type="submit" className="btn-contact px-5 py-2">
              Send Message
            </Button>
          </div>
        </Form>

        {submitted && (
          <Alert variant="success" className="mt-4 text-center w-75 mx-auto">
            Thank you for reaching out! We'll contact you shortly.
          </Alert>
        )}
      </Container>
    </div>
  );
};

export default Contact;
