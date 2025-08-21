import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt, FaDatabase } from 'react-icons/fa';
import { SiDjango, SiMysql } from 'react-icons/si';


const Skills = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="skill-icon html-icon" /> },
    { name: "CSS", icon: <FaCss3Alt className="skill-icon css-icon" /> },
    { name: "JavaScript", icon: <FaJs className="skill-icon js-icon" /> },
    { name: "React", icon: <FaReact className="skill-icon react-icon" /> },
    { name: "Django", icon: <SiDjango className="skill-icon django-icon" /> },
    { name: "Python", icon: <FaPython className="skill-icon python-icon" /> },
    { name: "Git", icon: <FaGitAlt className="skill-icon git-icon" /> },
    { name: "MySQL", icon: <SiMysql className="skill-icon mysql-icon" /> }
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-container">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-icon-container" aria-label={skill.name}>
              {skill.icon}
              <span className="skill-tooltip">{skill.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;