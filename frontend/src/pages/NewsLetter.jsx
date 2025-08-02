import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import './Common.css';

const NewsLetter = () => {

  const [email, setEmail] = useState('');
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    setValidated(true);
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="newsletter-section">
      <Container className="text-center p-5">
        <h2 className="mb-4 text-white">Subscribe to Our Newsletter</h2>
        <p className="mb-4 text-white-50">
          Get the latest updates, offers, and news straight to your inbox.
        </p>
        <Form noValidate validated={validated} onSubmit={handleSubmit} className="d-flex justify-content-center align-items-center newsletter-form">
          <Form.Group controlId="formEmail" className="flex-grow-1 me-3">
            <Form.Control
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
            />
            <Form.Control.Feedback type="invalid">
              Please enter a valid email.
            </Form.Control.Feedback>
          </Form.Group>
          <Button type="submit" className="btn-newsletter px-4">
            Subscribe
          </Button>
        </Form>
        {submitted && (
          <Alert variant="success" className="mt-4 mx-auto w-50">
            Thank you for subscribing!
          </Alert>
        )}
      </Container>
    </div>
  );
};

export default NewsLetter;
