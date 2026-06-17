import React from 'react'
import { Container, Row, Col, ProgressBar } from 'react-bootstrap'
import FadeInSection from './FadeInSection'

const Skills = () => {
  const leftSkills = [
    { name: 'React', level: 90, icon: 'bi-filetype-jsx', color: '#69ccf6' },
    { name: 'JavaScript', level: 85, icon: 'bi-filetype-js', color: '#F7DF1E' },
    { name: 'HTML', level: 95, icon: 'bi-filetype-html', color: '#E34F26' },
    { name: 'CSS', level: 90, icon: 'bi-filetype-css', color: '#1572B6' },
  ]

  const rightSkills = [
    { name: 'Bootstrap', level: 85, icon: 'bi-bootstrap', color: '#7952B3' },
    { name: 'Python', level: 80, icon: 'bi-filetype-py', color: '#3776AB' },
    { name: 'MySQL', level: 75, icon: 'bi-database', color: '#00758F' },
  ]

  const SkillItem = ({ skill }) => (
    <div className="skill-item">
     
      <div className="skill-icon-wrapper">
        <div className="skill-icon-box" style={{ backgroundColor: skill.color }}>
          <i className={`bi ${skill.icon} text-white`}></i>
        </div>
      </div>
      
    
      <div className="skill-content">
        <div className="skill-name">{skill.name}</div>
        <div className="skill-bar-area">
          <ProgressBar 
            now={skill.level} 
            className="custom-progress" 
            variant="primary" 
          />
          <span className="skill-percentage">{skill.level}%</span>
        </div>
      </div>
    </div>
  )

  return (
    <section id="skills" className="skills-section py-5">
      <Container>
        <FadeInSection>
          <h2 className="section-title text-center">Skills</h2>
          <div className="title-underline mx-auto"></div>
          
          <Row className="mt-5">
            <Col lg={6}>
              {leftSkills.map((skill, index) => (
                <SkillItem key={index} skill={skill} />
              ))}
            </Col>
            <Col lg={6}>
              {rightSkills.map((skill, index) => (
                <SkillItem key={index} skill={skill} />
              ))}
            </Col>
          </Row>
        </FadeInSection>
      </Container>
    </section>
  )
}

export default Skills