import React, { useState, useRef } from 'react';
import Header from './Header';
import Hero from './Hero';
import Experience from './Experience';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';
import Footer from './Footer';
import './App.css';

function App() {
  const [highlightHero, setHighlightHero] = useState(false);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);
  const [highlightSkills, setHighlightSkills] = useState(false);
  const [highlightContact, setHighlightContact] = useState(false);

  // Scroll to the Hero section and highlight it
  const handleAboutClick = (e) => {
    e.preventDefault();
    setHighlightHero(true);
    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      setHighlightHero(false);
    }, 3000);
  };

  // Scroll to Experience and trigger box animations one by one
  const handleExperienceClick = (e) => {
    e.preventDefault();
    const expSection = document.getElementById('experience');
    if (expSection) {
      expSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const boxes = expSection.querySelectorAll('.container');
        boxes.forEach((box, index) => {
          setTimeout(() => {
            box.classList.remove('visible');
            void box.offsetWidth;
            box.classList.add('visible');
          }, index * 300);
        });
      }, 500);
    }
  };

  // Scroll to Skills and trigger animation
  const handleSkillsClick = (e) => {
    e.preventDefault();
    if (skillsRef.current) {
      skillsRef.current.scrollIntoView({ behavior: 'smooth' });
      setHighlightSkills(true);
      setTimeout(() => setHighlightSkills(false), 3000);
    }
  };

  // Scroll to Contact and trigger animation
  const handleContactClick = (e) => {
    e.preventDefault();
    if (contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: 'smooth' });
      setHighlightContact(true);
      setTimeout(() => setHighlightContact(false), 3000);
    }
  };

  return (
    <div className="App">
      <Header 
        onAboutClick={handleAboutClick} 
        onExperienceClick={handleExperienceClick} 
        onSkillsClick={handleSkillsClick} 
        onContactClick={handleContactClick} 
      />
      <Hero highlight={highlightHero} />
      <Experience />
      <Projects />
      <Skills ref={skillsRef} highlight={highlightSkills} />
      <Contact ref={contactRef} highlight={highlightContact} />
      <Footer />
    </div>
  );
}

export default App;
