import React from 'react';
import { Container, Form, Button } from 'react-bootstrap';

const Contact = () => (
  <section id="contact" className="py-5 bg-dark text-light">
    <Container>
      <h2 className="text-center mb-4">Contact Us</h2>
      <Form className="mx-auto" style={{ maxWidth: '500px' }}>
        <Form.Group className="mb-3">
          <Form.Control type="text" placeholder="Your Name" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control type="email" placeholder="Your Email" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control as="textarea" rows={3} placeholder="Your Message" />
        </Form.Group>
        <Button variant="warning" type="submit" className="w-100">Send Message</Button>
      </Form>
    </Container>
  </section>
);

export default Contact;
