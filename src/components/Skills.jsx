import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styled from 'styled-components';

const SkillsSection = styled.section`
  background-color: ${props => props.darkMode ? 'var(--light)' : '#f8f9fa'};
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
  margin-top: 50px;
`;

const SkillCard = styled(motion.div)`
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  text-align: center;
  transition: var(--transition);
  border: 1px solid rgba(67, 97, 238, 0.1);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-hover);
  }
  
  i {
    font-size: 3rem;
    color: var(--primary);
    margin-bottom: 20px;
  }
  
  h3 {
    margin-bottom: 15px;
    font-size: 1.5rem;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 10px;
  background: #e9ecef;
  border-radius: 5px;
  margin-top: 20px;
  overflow: hidden;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  border-radius: 5px;
`;

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: "Web Automation", icon: "fas fa-robot", level: 90 },
    { name: "JavaScript", icon: "fab fa-js", level: 85 },
    { name: "React", icon: "fab fa-react", level: 80 },
    { name: "Python", icon: "fab fa-python", level: 75 },
    { name: "Data Analysis", icon: "fas fa-chart-line", level: 85 },
    { name: "APIs", icon: "fas fa-code", level: 80 },
    { name: "UI/UX Design", icon: "fas fa-paint-brush", level: 70 },
    { name: "Economics", icon: "fas fa-coins", level: 95 }
  ];

  return (
    <SkillsSection id="skills" darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '50px', position: 'relative' }}>
            My Skills
            <span style={{ 
              position: 'absolute', 
              bottom: '-10px', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              width: '100px', 
              height: '4px', 
              background: 'var(--primary)' 
            }}></span>
          </h2>
          
          <SkillsGrid>
            {skills.map((skill, index) => (
              <SkillCard
                key={index}
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <i className={skill.icon}></i>
                <h3>{skill.name}</h3>
                <ProgressBar>
                  <ProgressFill
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                  />
                </ProgressBar>
              </SkillCard>
            ))}
          </SkillsGrid>
        </motion.div>
      </div>
    </SkillsSection>
  );
};

export default Skills;