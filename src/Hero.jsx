// Hero.js
import React from 'react';
import './Hero.css';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

function Hero({ highlight }) {
  return (
    <section className={`hero ${highlight ? 'highlighted' : ''}`} id="home">
      <h2>Hi, my name is</h2>
      <h1>
        Your Name.
        <span>I build data-driven web applications, integrating analytics, visualization, and machine learning to transform raw data into actionable insights...</span>
      </h1>
      <p>
        I’m a software developer specializing in building scalable, user-friendly applications using modern web technologies and data-driven solutions.
      </p>
      <div className="social-container">
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="social-icon" />
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub className="social-icon" />
        </a>
        <a
          
         href="https://mail.google.com/mail/?view=cm&fs=1&to=youremail@example.com"
          target="_blank"
          rel="noopener noreferrer"

          aria-label="Gmail"
        >
          <FaEnvelope className="social-icon" />
        </a>
      </div>
      <a
        href="/Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="resume-btn"
      >
        Resume
      </a>
    </section>
  );
}

export default Hero;
