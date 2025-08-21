import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';


const Contact = () => {
  return (
    <footer className="portfolio-footer">
      <div className="footer-content">
        <p className="copyright">
          &copy; {new Date().getFullYear()} Akhil Karunan. All rights reserved.
        </p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;