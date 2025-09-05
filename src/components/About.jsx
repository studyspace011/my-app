import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const AboutSection = styled.section`
  background-color: ${props => props.darkMode ? 'var(--light)' : 'white'};
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const ProfileImage = styled(motion.div)`
  width: 300px;
  height: 300px;
  border-radius: 50%;
  margin: 0 auto;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 6rem;
  box-shadow: var(--shadow);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: rgba(255, 255, 255, 0.1);
    transform: rotate(45deg);
    animation: shine 3s infinite;
  }
  
  @keyframes shine {
    0% { transform: translateX(-100%) rotate(45deg); }
    100% { transform: translateX(100%) rotate(45deg); }
  }
`;

const AboutText = styled.div`
  h2 {
    font-size: 2.5rem;
    margin-bottom: 30px;
    position: relative;
    display: inline-block;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 80px;
      height: 4px;
      background: var(--primary);
    }
  }
  
  p {
    margin-bottom: 20px;
    font-size: 1.1rem;
    line-height: 1.8;
  }
`;

const About = () => {
  return (
    <AboutSection id="about" darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <AboutContent>
            <ProfileImage
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              👨‍💻
            </ProfileImage>
            <AboutText>
              <h2>About Me</h2>
              <p>
                I'm Aavid, a passionate Economics student with a deep fascination for technology and automation. 
                I bridge the gap between economic theory and practical tech solutions.
              </p>
              <p>
                My journey began with curiosity about how systems work, and evolved into building tools that 
                make data more accessible and processes more efficient. I specialize in web automation, 
                creating dashboards that turn complex data into actionable insights.
              </p>
              <p>
                When I'm not coding or studying economic models, you'll find me exploring new technologies, 
                writing about my discoveries, or mentoring others in the tech community.
              </p>
            </AboutText>
          </AboutContent>
        </motion.div>
      </div>
    </AboutSection>
  );
};

export default About;