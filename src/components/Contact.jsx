import React, { useState } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import FadeInSection from './FadeInSection'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [submitStatus, setSubmitStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    

    const formDataObj = new FormData()
    formDataObj.append('access_key', 'ca0257ed-d5ff-465f-a364-b60508735ce6') 
    formDataObj.append('name', formData.name)
    formDataObj.append('email', formData.email)
    formDataObj.append('subject', formData.subject)
    formDataObj.append('message', formData.message)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataObj
      })

      const data = await response.json()

      if (data.success) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitStatus(''), 5000)
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    }
  }

  return (
    <section id="contact" className="contact-section py-5">
      <Container>
        <FadeInSection>
          <h2 className="section-title text-center">Contact Me</h2>
          <div className="title-underline mx-auto"></div>
          <Row className="mt-5">
            <Col lg={4} className="mb-4 mb-lg-0">
              <div className="contact-info">
                <div className="info-item mb-3">
                  <i className="bi bi-envelope-fill text-primary"></i>
                  <span>madhumithasettu09@gmail.com</span>
                </div>
                <div className="info-item mb-3">
                  <i className="bi bi-telephone-fill text-primary"></i>
                  <span>+91 80152 35288</span>
                </div>
                <div className="info-item mb-3">
                  <i className="bi bi-geo-alt-fill text-primary"></i>
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
                
                <div className="info-item mb-3">
                  <i className="bi bi-github text-primary"></i>
                  <span>github.com/Madhumithaa-17</span>
                </div>
              </div>
            </Col>
            <Col lg={8}>
              <Form onSubmit={handleSubmit} className="contact-form">
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                
              
                {submitStatus === 'success' && (
                  <div className="alert alert-success">
                    <i className="bi bi-check-circle me-2"></i>
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="alert alert-danger">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    Something went wrong. Please try again.
                  </div>
                )}

                <Button type="submit" variant="primary" className="btn-custom">
                  <i className="bi bi-send me-2"></i>Send Message
                </Button>
              </Form>
            </Col>
          </Row>
        </FadeInSection>
      </Container>
    </section>
  )
}

export default Contact