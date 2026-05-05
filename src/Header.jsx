import React from 'react';
import './Header.css';

function Header({ onAboutClick, onExperienceClick, onSkillsClick, onContactClick }) {
  const handleProjectsClick = (e) => {
    e.preventDefault();
    const projectSection = document.getElementById('projects');
    
    if (projectSection) {
      projectSection.scrollIntoView({ behavior: 'smooth' });

      // Ensure animation triggers after scrolling
      setTimeout(() => {
        projectSection.querySelectorAll('.project-box').forEach((box) => {
          box.classList.remove('visible'); // Reset animation
          void box.offsetWidth; // Force reflow
          box.classList.add('visible'); // Trigger animation
        });
      }, 600); // Adjust delay if needed
    }
  };

  return (
    <header className="site-header">
      <nav>
        <div className="nav-logo">Portfolio</div>
        <ul className="nav-links">
          <li>
            <a href="#home" onClick={(e) => { e.preventDefault(); onAboutClick(e); }}>01. About</a>
          </li>
          <li>
            <a href="#experience" onClick={(e) => { e.preventDefault(); onExperienceClick(e); }}>02. Experience</a>
          </li>
          <li>
            <a href="#projects" onClick={handleProjectsClick}>03. Projects</a>
          </li>
          <li>
            <a href="#skills" onClick={(e) => { e.preventDefault(); onSkillsClick(e); }}>04. Skills</a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onContactClick(e); }}>05. Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
