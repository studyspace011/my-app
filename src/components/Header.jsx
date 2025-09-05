import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 20px 0;
  transition: all 0.4s ease;
  background-color: ${props => props.darkMode ? 'rgba(18, 18, 18, 0.9)' : 'rgba(255, 255, 255, 0.9)'};
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
`;

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  .container;
`;

const Logo = styled(motion.a)`
  font-size: 28px;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
  display: flex;
  align-items: center;
`;

const Nav = styled.nav`
  ul {
    display: flex;
    list-style: none;
    
    li {
      margin-left: 30px;
      
      a {
        text-decoration: none;
        color: var(--dark);
        font-weight: 500;
        font-size: 16px;
        position: relative;
        padding: 5px 0;
        transition: all 0.3s ease;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: all 0.3s ease;
        }
        
        &:hover::after {
          width: 100%;
        }
      }
    }
  }
`;

const Header = ({ darkMode }) => {
  return (
    <HeaderWrapper darkMode={darkMode}>
      <NavContainer>
        <Logo
          href="#home"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          A<span style={{color: 'var(--primary)'}}>a</span>vid
        </Logo>
        <Nav>
          <ul>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#home">Home</a>
            </motion.li>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#about">About</a>
            </motion.li>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#skills">Skills</a>
            </motion.li>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#projects">Projects</a>
            </motion.li>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#journal">Journal</a>
            </motion.li>
            <motion.li whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
              <a href="#contact">Contact</a>
            </motion.li>
          </ul>
        </Nav>
      </NavContainer>
    </HeaderWrapper>
  );
};

export default Header;