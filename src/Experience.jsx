// Experience.js
import React, { useEffect, useRef } from 'react';
import './Experience.css';

function Experience() {
  const containersRef = useRef([]);

  // Helper to add container elements to our ref array
  const addToRefs = (el) => {
    if (el && !containersRef.current.includes(el)) {
      containersRef.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Copy the current containers to a local variable and observe them
    const currentContainers = containersRef.current.slice();
    currentContainers.forEach((container) => {
      observer.observe(container);
    });

    return () => {
      currentContainers.forEach((container) => {
        observer.unobserve(container);
      });
    };
  }, []);

  return (
    <section className="experience" id="experience">
      <h2>Experience</h2>
      <div className="timeline">
        {/* Box 1 (Left) */}
        <div className="container left" ref={addToRefs}>
          <div className="content">
            <h3>Job Title One</h3>
            <p>
              Brief description of your role and responsibilities. Company, time period, and key achievements.
            </p>
          </div>
        </div>

        {/* Box 2 (Right) */}
        <div className="container right" ref={addToRefs}>
          <div className="content">
            <h3>Job Title Two</h3>
            <p>
              Brief description of your role. Highlight technologies used and major accomplishments.
            </p>
          </div>
        </div>

        {/* Box 3 (Left) */}
        <div className="container left" ref={addToRefs}>
          <div className="content">
            <h3>Job Title Three</h3>
            <p>
              Another role description. Mention responsibilities and notable projects.
            </p>
          </div>
        </div>

        {/* Box 4 (Right) */}
        <div className="container right" ref={addToRefs}>
          <div className="content">
            <h3>Job Title Four</h3>
            <p>
              Share details about this experience. What made this role unique.
            </p>
          </div>
        </div>

        {/* Box 5 (Left) */}
        <div className="container left" ref={addToRefs}>
          <div className="content">
            <h3>Job Title Five</h3>
            <p>
              Final role or experience highlight. Additional responsibilities or achievements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
