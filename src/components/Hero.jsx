import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'

const Hero = ({ setActiveSection }) => {
  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">


          <Col
            xs={12}
            lg={6}
            className="hero-image text-center order-1 order-lg-2 mt-4 mt-lg-0"
          >
            <div className="profile-image-container">
              <img
                src="./profile.jpeg"
                alt="Madhumitha"
                className="profile-image"
              />
            </div>
          </Col>


          <Col
            xs={12}
            lg={6}
            className="hero-content text-center text-lg-start order-2 order-lg-1"
          >
            <p className="greeting">Hi, I'm</p>
            <h1 className="display-name">Madhumitha</h1>
            <h2 className="title">Frontend Developer</h2>
            <p className="description">
              I build responsive and user-friendly web applications using React.js.
              I love turning ideas into real products.
            </p>
            <div className="hero-buttons d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3 mb-4">
              <Button variant="primary" className="btn-custom" onClick={() => scrollTo('projects')}>
                View Projects <i className="bi bi-arrow-right ms-2"></i>
              </Button>
              <Button variant="outline-secondary" className="btn-outline-custom" onClick={() => scrollTo('contact')}>
                <i className="bi bi-envelope me-2"></i>Contact Me
              </Button>
            </div>
            <div className="social-icons d-flex justify-content-center justify-content-lg-start gap-3">
              <a href="https://github.com/Madhumithaa-17" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-github"></i>
              </a>
              <a href="www.linkedin.com/in/madhumithasettu" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="mailto:madhumithasettu09@gmail.com" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-envelope-fill"></i>
              </a>

              <a href="https://www.snapchat.com/add/madhu.1917?share_id=8MTLrc9Jv3U&locale=en-US" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-snapchat"></i>
              </a>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  )
}

export default Hero