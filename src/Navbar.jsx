import React from "react";
import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";



function Navbar() {
   // Replace these with your actual links
    const socialLinks = {
        whatsapp: "https://wa.me/917994175572", // Replace with your number
        linkedin: "https://www.linkedin.com/in/akhil-karunan",
        email: "mailto:akhilkarunan0@gmail.com",
        github: "https://github.com/Akhilkarunan"
    };
    return (
        <header className="header">
            <div className="background-overlay"></div>
            <div className="background-text">PORTFOLIO</div>
            
            <nav className="nav-container">
                <ul className="nav-list">
                    <li><a href="#about">About</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            
            <div className="hero">
                <h1>Akhil Karunan</h1>
                <p>Python Django - React.JS - Full Stack Web Developer</p>
            </div>

              <div className="social-buttons">
                    <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="social-btn">
                        <FaWhatsapp className="icon" />
                    </a>
                    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
                        <FaLinkedin className="icon" />
                    </a>
                    <a href={socialLinks.email} className="social-btn">
                        <FaEnvelope className="icon" />
                    </a>
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-btn">
                        <FaGithub className="icon" />
                    </a>
                </div>

        </header>
    )
}

export default Navbar;