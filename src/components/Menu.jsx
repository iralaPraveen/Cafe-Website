import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const items = [
  { name: 'Cappuccino', price: '₹120', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348' },
  { name: 'Chocolate Cake', price: '₹90', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587' },
  { name: 'Cold Coffee', price: '₹130', img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096' },
];

const Menu = () => (
  <section id="menu" className="py-5 bg-light">
    <Container>
      <h2 className="text-center mb-4">Our Menu</h2>
      <Row>
        {items.map((item, i) => (
          <Col md={4} key={i} className="mb-4">
            <Card className="shadow-sm">
              <Card.Img variant="top" src={item.img} />
              <Card.Body>
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>{item.price}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default Menu;
