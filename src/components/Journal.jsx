import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const JournalSection = styled.section`
  background-color: ${props => props.darkMode ? 'var(--light)' : '#f8f9fa'};
`;

const JournalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 40px;
  margin-top: 50px;
`;

const JournalCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  border: 1px solid rgba(67, 97, 238, 0.1);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-hover);
  }
  
  .journal-image {
    height: 180px;
    background: linear-gradient(135deg, var(--accent), var(--primary));
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 3rem;
  }
  
  .journal-content {
    padding: 30px;
    
    .date {
      color: var(--gray);
      font-size: 0.9rem;
      margin-bottom: 10px;
    }
    
    h3 {
      font-size: 1.4rem;
      margin-bottom: 15px;
      color: var(--dark);
      transition: var(--transition);
    }
    
    p {
      margin-bottom: 20px;
      color: var(--gray);
      line-height: 1.6;
    }
    
    .read-more {
      color: var(--primary);
      font-weight: 600;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: var(--transition);
      
      &:hover {
        gap: 10px;
      }
    }
  }
`;

const Journal = () => {
  const articles = [
    {
      title: "Automating Economic Data Collection",
      excerpt: "How I built a system to automatically gather and process economic indicators from multiple sources.",
      date: "June 15, 2024",
      icon: "📝"
    },
    {
      title: "Visualizing Supply and Demand",
      excerpt: "Creating interactive models to help students understand economic concepts through visualization.",
      date: "May 28, 2024",
      icon: "📉"
    },
    {
      title: "Building My First Web Scraper",
      excerpt: "The journey from zero to creating a functional web scraper for economic data extraction.",
      date: "April 12, 2024",
      icon: "🕷️"
    },
    {
      title: "React vs Vue for Data Dashboards",
      excerpt: "Comparing frameworks for building interactive data visualization applications in economics.",
      date: "March 30, 2024",
      icon: "⚖️"
    },
    {
      title: "The Economics of Automation",
      excerpt: "Exploring how automation technologies are reshaping economic models and labor markets.",
      date: "February 18, 2024",
      icon: "🤖"
    },
    {
      title: "My Journey into Tech",
      excerpt: "How an economics student discovered a passion for programming and web development.",
      date: "January 5, 2024",
      icon: "🚀"
    }
  ];

  return (
    <JournalSection id="journal" darkMode={document.body.classList.contains('dark-mode')}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '50px', position: 'relative' }}>
            Journal & Articles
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
          
          <JournalGrid>
            {articles.map((article, index) => (
              <JournalCard
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="journal-image">
                  {article.icon}
                </div>
                <div className="journal-content">
                  <div className="date">{article.date}</div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <a href="#" className="read-more">
                    Read More <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </JournalCard>
            ))}
          </JournalGrid>
        </motion.div>
      </div>
    </JournalSection>
  );
};

export default Journal;