import React, { useEffect, useRef } from 'react';
import './Contact.css';

const Contact = React.forwardRef((props, ref) => {
  const contactRef = useRef(null);

  useEffect(() => {
    if (contactRef.current && props.highlight) {
      contactRef.current.classList.remove('visible');
      void contactRef.current.offsetWidth;
      contactRef.current.classList.add('visible');
    }
  }, [props.highlight]);

  return (
    <section
      className="contact"
      id="contact"
      ref={(el) => {
        contactRef.current = el;
        if (ref) ref.current = el;
      }}
    >
      <h2>Contact Me</h2>
      <p>Feel free to reach out to me!</p>

      <div className="contact-details">
        <p>
        Email: <span style={{ color: '#64ffda' , fontWeight: 'bold'}}>
        your-email@example.com
        </span>
        </p>
        <p>
          LinkedIn:{' '}
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/yourprofile
          </a>
        </p>

        <p>
          GitHub:{' '}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/yourgithub
          </a>
        </p>
      </div>
    </section>
  );
});

export default Contact;