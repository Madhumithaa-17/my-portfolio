import React from 'react'
import { Container, Button } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className="footer-section py-4">
      <Container>
        <div className="d-flex justify-content-between align-items-center">
          <p className="mb-0">© 2026 Madhumitha. All rights reserved.</p>
          <Button variant="outline-secondary" size="sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <i className="bi bi-arrow-up"></i>
          </Button>
        </div>
      </Container>
    </footer>
  )
}
export default Footer