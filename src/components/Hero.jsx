import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import styled from 'styled-components';

const HeroSection = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--light) 0%, #eef2ff 100%);
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(67, 97, 238, 0.1) 0%, transparent 70%);
    animation: rotate 20s linear infinite;
    z-index: -1;
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const HeroContent = styled.div`
  max-width: 800px;
  padding: 0 20px;
  
  h1 {
    font-size: 4rem;
    margin-bottom: 20px;
    line-height: 1.2;
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 40px;
    color: var(--gray);
    max-width: 600px;
  }
  
  .btn-group {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    
    @media (max-width: 768px) {
      flex-direction: column;
    }
  }
`;

const TypewriterText = styled(motion.h1)`
  overflow: hidden;
  border-right: 3px solid var(--primary);
  white-space: nowrap;
  margin: 0;
  letter-spacing: 2px;
`;

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Hi, I'm Aavid 👋 – Economics Student & Digital Explorer";
  const controls = useAnimation();

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i <= fullText.length) {
        setText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(typing);
        controls.start({
          borderColor: 'transparent',
          transition: { duration: 0.5 }
        });
      }
    }, 80);

    return () => clearInterval(typing);
  }, [controls]);

  return (
    <HeroSection id="home">
      <div className="container">
        <HeroContent>
          <TypewriterText
            animate={controls}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.1 }}
          >
            {text}
          </TypewriterText>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            Building systems that connect Economics, Data, and Technology. Exploring web automation, data dashboards, and EdTech projects.
          </motion.p>
          
          <div className="btn-group">
            <motion.a
              href="#projects"
              className="btn"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0, 0, 0, 0.15)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 0.6 }}
            >
              View My Projects
            </motion.a>
            
            <motion.a
              href="/cv.pdf"
              className="btn"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0, 0, 0, 0.15)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 0.6 }}
              style={{ background: 'transparent', border: '2px solid var(--primary)', color: 'var(--primary)' }}
            >
              Download CV
            </motion.a>
          </div>
        </HeroContent>
      </div>
    </HeroSection>
  );
};

export default Hero;