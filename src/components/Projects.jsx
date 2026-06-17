import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import FadeInSection from './FadeInSection'

const Projects = () => {
  const projects = [
   

     {
      title: 'Task Management',
      description: 'A task manager to add, update, delete, and mark tasks as complete.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop',
      demoLink: 'https://madhumithaa-17.github.io/task-management/'
    },
    {
      title: 'Food Recipe Finder',
      description: 'A responsive food recipe website built with React, Vite, react Bootstrap and themealdb API.',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop',
      demoLink: 'https://madhumithaa-17.github.io/recipe-finder/'
    },

     {
      title: 'Cosmetics E-Commerce Website',
      description: 'A responsive cosmetics e-commerce website built with React, Vite,Bootstrap, and DummyJSON API.',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=400&fit=crop',
      demoLink: 'https://madhumithaa-17.github.io/cosmetics-shop/'
    },

  ]

  return (
    <section id="projects" className="projects-section py-5">
      <Container>
        <FadeInSection>
          <h2 className="section-title text-center">Projects</h2>
          <div className="title-underline mx-auto"></div>
          <Row className="mt-5">
            {projects.map((project, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card className="project-card h-100">
                  <Card.Img variant="top" src={project.image} className="project-image" />
                  <Card.Body>
                    <Card.Title className="project-title">{project.title}</Card.Title>
                    <Card.Text className="project-description">
                      {project.description}
                    </Card.Text>

                    <Button
                      variant="outline-primary"
                      href={project.demoLink}
                      target="_blank"
                    >
                      Live Demo
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </FadeInSection>
      </Container>
    </section>
  )
}

export default Projects