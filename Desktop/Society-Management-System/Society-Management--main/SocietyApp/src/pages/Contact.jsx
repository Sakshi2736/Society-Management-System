import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Contact.css';

const Contact = () => (
  <div className="contact-page">
    <Container className="contact-container">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <div className="contact-card">
            <h2 className="text-center mb-4">Contact Us</h2>
            <p className="contact-info">You can reach us at: <a href="mailto:contact@societymgmt.com">contact@societymgmt.com</a></p>
            <p className="contact-info">Mobile: 9859854245, 8456215778</p>
            <p className="contact-info">Address: SocietyMagmt, near Bharati Vidyapeeth, Sector 7, CBD Belapur, Navi Mumbai, Maharashtra 400614</p>
          </div>
        </Col>
      </Row>
    </Container>
  </div>
);

export default Contact;
