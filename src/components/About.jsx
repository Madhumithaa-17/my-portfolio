import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import FadeInSection from './FadeInSection'

const About = () => {
  return (
    <section id="about" className="about-section py-5">
      <Container>
        <FadeInSection>
          <Row className="align-items-center">
            <Col lg={6} className="text-center mb-4 mb-lg-0">
          
              <img 
                src="./about.png" 
                alt="About Illustration" 
                className="about-illustration-img" 
              />
            </Col>
            <Col lg={6}>
              <h2 className="section-title">About Me</h2>
              <div className="title-underline"></div>
              <p className="about-text">
              I am a passionate Frontend Developer with knowledge of HTML, CSS, JavaScript, React, Bootstrap, Python, and MySQL. I enjoy building responsive and user-friendly web applications with clean UI and modern design principles.

              </p>
              <p className="about-text">
              Currently, I am improving my skills in Django, AWS, and Data Structures to become a full-stack developer and strengthen my problem-solving abilities. I am always eager to learn new technologies and work on real-world projects.
              </p>
            </Col>
          </Row>
        </FadeInSection>
      </Container>
    </section>
  )
}

export default About