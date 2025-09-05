import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import styled from 'styled-components';

const ContactSection = styled.section`
  background-color: ${props => props.darkMode ? 'var(--light)' : 'white'};
  position: relative;
  overflow: hidden;
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactForm = styled.form`
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  
  h3 {
    font-size: 1.8rem;
    margin-bottom: 30px;
    color: var(--dark);
  }
  
  .form-group {
    margin-bottom: 25px;
    
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: var(--dark);
    }
    
    input, textarea {
      width: 100%;
      padding: 15px;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      font-family: 'Inter', sans-serif;
      font-size: 16px;
      transition: var(--transition);
      
      &:focus {
        outline: none;
        border-color: var(--primary);
        box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
      }
    }
    
    textarea {
      min-height: 150px;
      resize: vertical;
    }
  }
  
  button {
    width: 100%;
    padding: 15px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    box-shadow: var(--shadow);
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-hover);
    }
  }
`;

const ContactInfo = styled.div`
  h3 {
    font-size: 1.8rem;
    margin-bottom: 30px;
    color: var(--dark);
  }
  
  p {
    margin-bottom: 30px;
    font-size: 1.1rem;
    line-height: 1.8;
    color: var(--gray);
  }
  
  .social-links {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }
  
  .social-link {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--light);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    font-size: 20px;
    transition: var(--transition);
    box-shadow: var(--shadow);
    
    &:hover {
      transform: translateY(-5px) scale(1.1);
      background: var(--primary);
      color: white;
      box-shadow: var(--shadow-hover);
    }
  }
`;

const Contact = () => {
  return (
    <ContactSection id="contact" darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '50px', position: 'relative' }}>
            Get In Touch
            <span style={{ 
              position: 'absolute', 
              bottom: '-10px', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              width: '120px', 
              height: '4px', 
              background: 'var(--primary)' 
            }}></span>
          </h2>
          
          <ContactContent>
            <ContactForm>
              <h3>Send Me a Message</h3>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Your Message" required></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </ContactForm>
            
            <ContactInfo>
              <h3>Let's Connect</h3>
              <p>
                I'm always interested in new opportunities, collaborations, and conversations about technology, 
                economics, and automation. Feel free to reach out!
              </p>
              <p>
                Whether you have a project in mind, want to discuss ideas, or just want to say hello, 
                I'd love to hear from you.
              </p>
              
              <div className="social-links">
                <motion.a
                  href="#"
                  className="social-link"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaGithub />
                </motion.a>
                <motion.a
                  href="#"
                  className="social-link"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaLinkedin />
                </motion.a>
                <motion.a
                  href="#"
                  className="social-link"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTwitter />
                </motion.a>
                <motion.a
                  href="mailto:aavid@example.com"
                  className="social-link"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaEnvelope />
                </motion.a>
              </div>
            </ContactInfo>
          </ContactContent>
        </motion.div>
      </div>
    </ContactSection>
  );
};

export default Contact;