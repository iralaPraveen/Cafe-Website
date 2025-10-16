import React from 'react';
import { Link } from 'react-scroll';
import { Navbar, Nav, Container } from 'react-bootstrap';

const CafeNavbar = () => (
  <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
    <Container>
      <Navbar.Brand href="#">Cafe Delight</Navbar.Brand>
      <Navbar.Toggle aria-controls="navbar-nav" />
      <Navbar.Collapse id="navbar-nav">
        <Nav className="ms-auto">
          {['home', 'about', 'menu', 'gallery', 'contact'].map((section) => (
            <Nav.Link as={Link} key={section} to={section} smooth duration={500}>
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default CafeNavbar;
