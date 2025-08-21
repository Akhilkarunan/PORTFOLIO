import React from "react";
import Profilepic from "./assets/images/profile.jpg"

function Content() {
    return (
        <section id="about" className="section">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I’m Akhil Karunan, a BBA degree holder refining skills in Python Full Stack Web Development,with experience in both front-end and
back-end technologies .Passionate about coding , especially using Python,Django, and React.js to build
modern,dynamic web applications. Excited to contribute to innovative projects,grow a successful career in tech ,
and blend business knowledge with technical expertise to create impactful digital solutions</p>

          
          
        </div>
        <div className="about-image">
          <img src={Profilepic} alt="Profile" loading="lazy"/>
        </div>
      </div>
    </section>
    )
}

export default Content