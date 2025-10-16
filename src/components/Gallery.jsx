import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Gallery = () => (
  <section id="gallery" className="py-5">
    <Container>
      <h2 className="text-center mb-4">Gallery</h2>
      <Row>
        {[1,2,3,4,5,6].map((i) => (
          <Col md={4} sm={6} key={i} className="mb-3">
            <img src={`https://source.unsplash.com/400x300/?coffee,cafe,${i}`} alt="Cafe" className="img-fluid rounded-3 shadow-sm" />
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default Gallery;
