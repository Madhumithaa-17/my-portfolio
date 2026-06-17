import React, { useState } from 'react'
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap'

const Navbar = ({ activeSection, setActiveSection }) => {
  const [expanded, setExpanded] = useState(false)

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    setExpanded(false) 
    const element = document.getElementById(sectionId)
    if (element) {
      const navHeight = 60
      const offset = element.getBoundingClientRect().top + window.scrollY - navHeight
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }

  return (
    <BSNavbar 
      expand="lg" 
      className="navbar-custom fixed-top"
      expanded={expanded}
    >
      <Container>
        <BSNavbar.Brand 
          href="#" 
          className="brand-logo" 
          onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
        >
          PORTFOLIO.
        </BSNavbar.Brand>
        <BSNavbar.Toggle 
          aria-controls="navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />
        <BSNavbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
              <Nav.Link
                key={section}
                href="#"
                active={activeSection === section}
                className="nav-link"
                onClick={(e) => { e.preventDefault(); scrollToSection(section) }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Nav.Link>
            ))}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar