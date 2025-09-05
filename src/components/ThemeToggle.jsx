import React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import styled from 'styled-components';

const ToggleButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background: transparent;
  border: 2px solid ${props => props.darkMode ? '#FFD43B' : '#4361ee'};
  color: ${props => props.darkMode ? '#FFD43B' : '#4361ee'};
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

  &:hover {
    transform: rotate(360deg) scale(1.1);
    box-shadow: 0 5px 25px rgba(0,0,0,0.2);
  }

  svg {
    transition: all 0.4s ease;
  }
`;

const ThemeToggle = ({ darkMode, setDarkMode }) => {
  return (
    <ToggleButton
      darkMode={darkMode}
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle dark mode"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </ToggleButton>
  );
};

export default ThemeToggle;