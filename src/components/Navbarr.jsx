import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';

function Navbarr({ darkMode, toggleTheme }) {

  // ✅ état pour contrôler ouverture/fermeture
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="navbar-custom"
      expanded={expanded}
    >
      <Container>

        {/* LEFT - AM */}
        <Navbar.Brand href="#home" className="logo">
          <span>A</span>
          <span>M</span>
        </Navbar.Brand>

        {/* TOGGLE BUTTON */}
        <Navbar.Toggle onClick={() => setExpanded(!expanded)} />

        <Navbar.Collapse>

          {/* CENTER MENU */}
          <Nav className="mx-auto nav-links">
            <Nav.Link href="#home" onClick={() => setExpanded(false)}>Home</Nav.Link>
            <Nav.Link href="#about" onClick={() => setExpanded(false)}>About</Nav.Link>
            <Nav.Link href="#skills" onClick={() => setExpanded(false)}>Skills</Nav.Link>
            <Nav.Link href="#projects" onClick={() => setExpanded(false)}>Projects</Nav.Link>
            <Nav.Link href="#contact" onClick={() => setExpanded(false)}>Contact</Nav.Link>
          </Nav>

          {/* RIGHT BUTTON */}
          <Button onClick={toggleTheme}>
            {darkMode ? "☀️" : "🌙"}
          </Button>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Navbarr;