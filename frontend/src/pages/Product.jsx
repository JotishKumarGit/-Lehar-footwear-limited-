import React, { useState } from "react";
import pro_1 from "../assets/pu.jpg";
import pro_2 from "../assets/pvc_footware.jpg";
import pro_3 from "../assets/shoes.jpg";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Common.css";
import { ProductPreviewModal, EnquiryModal } from "../components/models/Model";

const productData = [
  {
    img: pro_1,
    title: "PU Sandals",
    description:
      "Lightweight and durable polyurethane (PU) sandals perfect for daily wear. Slip-resistant sole and comfortable design.",
  },
  {
    img: pro_2,
    title: "PVC Footwear",
    description:
      "Affordable and water-resistant PVC slippers ideal for casual use. Easy to clean and available in multiple sizes.",
  },
  {
    img: pro_3,
    title: "Sports Shoes",
    description:
      "High-quality sports shoes designed for maximum comfort and performance. Breathable mesh upper with cushioned sole.",
  },
];

const Product = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handlePreviewShow = (product) => {
    setSelectedProduct(product);
    setShowPreview(true);
  };

  const handlePreviewClose = () => {
    setShowPreview(false);
    setSelectedProduct(null);
  };

  const handleEnquiryOpen = (product = null) => {
    if (product) setSelectedProduct(product);
    setShowEnquiry(true);
  };

  const handleEnquiryClose = () => {
    setShowEnquiry(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    const phone = "+919876543210";
    const text = `Product: ${selectedProduct?.title}\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const WaLink = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(WaLink, "_blank");
    console.log("data is passed to WhatsApp");
  };

  return (
    <div
      className="container-fluid p-0  py-5"
      style={{ backgroundColor: "InfoText" }}
    >
      <Container className="my-5  ">
        <h4 className="text-center text-danger">
          Our Exclusive Footwear Collection
        </h4>
        <h2 className="text-center text-white fw-bold mb-4">
          PU Footwear | EVA Footwear | PVC Footwear
        </h2>
        <Row className="justify-content-center">
          {productData.map((product, index) => (
            <Col md={4} sm={6} xs={12} key={index} className="mb-4">
              <Card className="product-card h-100">
                <div className="image-wrapper">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="base-image"
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      width: "100%",
                    }}
                  />
                </div>
                <Card.Body className="d-flex flex-column justify-content-between text-center">
                  <Card.Title className="fw-semibold">
                    {product.title}
                  </Card.Title>

                  <div className="d-flex justify-content-center gap-2 mt-auto">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handlePreviewShow(product)}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="info"
                      size="sm"
                      onClick={() => handleEnquiryOpen(product)}
                    >
                      Enquiry
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Product Preview Modals */}
        <ProductPreviewModal
          show={showPreview}
          handleClose={handlePreviewClose}
          product={selectedProduct}
          onEnquiryClick={() => {
            handlePreviewClose();
            handleEnquiryOpen();
          }}
        />

        {/* Enquery modal */}
        <EnquiryModal
          show={showEnquiry}
          handleClose={handleEnquiryClose}
          handleSubmit={handleSubmit}
          name={name}
          email={email}
          message={message}
          setName={setName}
          setEmail={setEmail}
          setMessage={setMessage}
          product={selectedProduct}
        />
      </Container>
    </div>
  );
};

export default Product;
