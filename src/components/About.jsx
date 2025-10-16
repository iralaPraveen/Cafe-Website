import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => (
  <section id="about" className="py-5">
    <Container>
      <Row className="align-items-center">
        <Col md={6}>
          <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93" alt="Cafe" className="img-fluid rounded-3 shadow" />
        </Col>
        <Col md={6}>
          <h2>About Us</h2>
          <p>At Cafe Delight, we serve premium coffee, snacks, and desserts crafted with love. Our cozy atmosphere makes every visit memorable.</p>
        </Col>
      </Row>
    </Container>
  </section>
);

export default About;
