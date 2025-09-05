import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const ProjectsSection = styled.section`
  background-color: ${props => props.darkMode ? 'var(--light)' : 'white'};
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 40px;
  margin-top: 50px;
`;

const ProjectCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  border: 1px solid rgba(67, 97, 238, 0.1);
  
  &:hover {
    transform: translateY(-15px) scale(1.02);
    box-shadow: var(--shadow-hover);
  }
  
  .project-image {
    height: 200px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 4rem;
  }
  
  .project-content {
    padding: 30px;
    
    h3 {
      font-size: 1.5rem;
      margin-bottom: 15px;
      color: var(--dark);
    }
    
    p {
      margin-bottom: 20px;
      color: var(--gray);
      line-height: 1.6;
    }
    
    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .tag {
      background: rgba(67, 97, 238, 0.1);
      color: var(--primary);
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
    }
  }
`;

const Projects = () => {
  const projects = [
    {
      title: "Economic Dashboard",
      description: "Interactive dashboard visualizing economic indicators with real-time data updates and predictive analytics.",
      technologies: ["React", "D3.js", "Python", "APIs"],
      icon: "📊"
    },
    {
      title: "Web Automation Suite",
      description: "Collection of automation scripts that streamline data collection, processing, and reporting tasks.",
      technologies: ["Python", "Selenium", "BeautifulSoup", "Cron"],
      icon: "🤖"
    },
    {
      title: "EdTech Platform",
      description: "Learning management system designed for economics students with interactive simulations and quizzes.",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      icon: "🎓"
    },
    {
      title: "Financial Tracker",
      description: "Personal finance application that categorizes expenses, predicts budgets, and provides saving recommendations.",
      technologies: ["React Native", "Firebase", "Chart.js", "ML"],
      icon: "💰"
    },
    {
      title: "Data Scraping API",
      description: "RESTful API that provides structured economic data scraped from various government and financial websites.",
      technologies: ["Python", "Flask", "PostgreSQL", "Docker"],
      icon: "🔌"
    },
    {
      title: "Interactive Econ Models",
      description: "Web-based simulations of economic models that allow users to adjust parameters and see real-time results.",
      technologies: ["JavaScript", "Three.js", "WebGL", "React"],
      icon: "📈"
    }
  ];

  return (
    <ProjectsSection id="projects" darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '50px', position: 'relative' }}>
            Featured Projects
            <span style={{ 
              position: 'absolute', 
              bottom: '-10px', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              width: '150px', 
              height: '4px', 
              background: 'var(--primary)' 
            }}></span>
          </h2>
          
          <ProjectsGrid>
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -15, scale: 1.02 }}
              >
                <div className="project-image">
                  {project.icon}
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tag">{tech}</span>
                    ))}
                  </div>
                  <motion.a
                    href="#"
                    className="btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ padding: '10px 20px', fontSize: '14px' }}
                  >
                    View Project
                  </motion.a>
                </div>
              </ProjectCard>
            ))}
          </ProjectsGrid>
        </motion.div>
      </div>
    </ProjectsSection>
  );
};

export default Projects;