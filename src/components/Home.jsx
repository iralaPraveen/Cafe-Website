import React from 'react';
import { Container } from 'react-bootstrap';

const Home = () => (
  <section id="home" className="vh-100 d-flex align-items-center text-center bg-dark text-light">
    <Container>
      <h1 className="display-3">Welcome to Cafe Delight</h1>
      <p className="lead">Freshly brewed coffee & tasty treats await you ☕</p>
      <a href="#menu" className="btn btn-warning mt-3">Explore Menu</a>
    </Container>
  </section>
);

export default Home;
