import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  background-color: ${props => props.darkMode ? 'var(--light)' : '#f8f9fa'};
  padding: 50px 0 30px;
  text-align: center;
`;

const FooterContent = styled.div`
  .footer-text {
    font-size: 1.2rem;
    margin-bottom: 20px;
    color: var(--dark);
  }
  
  .footer-icons {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 30px;
  }
  
  .footer-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    font-size: 18px;
    transition: var(--transition);
    box-shadow: var(--shadow);
    
    &:hover {
      transform: translateY(-5px) scale(1.1);
      background: var(--primary);
      color: white;
    }
  }
  
  .copyright {
    color: var(--gray);
    font-size: 0.9rem;
    padding-top: 20px;
    border-top: 1px solid rgba(0,0,0,0.1);
    margin-top: 30px;
  }
`;

const Footer = () => {
  return (
    <FooterWrapper darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FooterContent>
            <motion.p
              className="footer-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Built with ❤️ by Aavid
            </motion.p>
            
            <div className="footer-icons">
              <motion.a
                href="#"
                className="footer-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <i className="fab fa-github"></i>
              </motion.a>
              <motion.a
                href="#"
                className="footer-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <i className="fab fa-linkedin-in"></i>
              </motion.a>
              <motion.a
                href="#"
                className="footer-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <i className="fab fa-twitter"></i>
              </motion.a>
              <motion.a
                href="#"
                className="footer-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <i className="fas fa-envelope"></i>
              </motion.a>
            </div>
            
            <p className="copyright">
              © 2024 Aavid. All rights reserved.
            </p>
          </FooterContent>
        </motion.div>
      </div>
    </FooterWrapper>
  );
};

export default Footer;