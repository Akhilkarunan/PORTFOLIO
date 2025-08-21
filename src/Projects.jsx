import React from 'react';


const Projects = () => {
  const projects = {
    static: [
      {
        id: 1,
        title: "Kerala Tourism Website",
        description: "Built a responsive static web application for K.R TRAVELS showcasing Kerala tourism packages. Users can explore various destinations like Munnar, Alleppey, and Wayanad through interactive cards with descriptions and images. The site features a modern design inspired by Uber's color scheme with smooth navigation and engaging user experience",
        technologies: ["JavaScript", "CSS", "HTML","FontAwesome" ],
        video: "/videos/KeralaTourismPackages.mp4", // Video instead of image
        fallbackImage: "/images/jamie-street-jYVnwIc1H-c-unsplash.jpg",
        link: "#",
        github: "https://github.com/yourusername/portfolio"
      },
      {
        id: 3,
        title: " A Modern Car Rental Web",
        description: "Built a responsive car rental platform using frontend technologies. Users can explore various Indian vehicles (SUVs, sedans, hatchbacks), view specifications, and book instantly via WhatsApp integration. Implemented interactive color selection, smooth animations, and mobile-first responsive design",
        technologies: ["HTML", "CSS", "JavaScript", "WhatsApp Business API", "FontAwesome"],
        video: "/videos/JKDRIVES.mp4", // Video instead of image
        fallbackImage: "/images/jamie-street-jYVnwIc1H-c-unsplash.jpg",
        link: "https://akhilkarunan.github.io/Car-Rental-Website/Rental.html ",
        github: "https://github.com/yourusername/portfolio"
      },
      
      // More static projects...
    ],
    dynamic: [
      {
        id: 2,
        title: "Nouveaux Films - Movie Review Website ",
         description: "Built a movie review and discovery platform using Python Django. Users can explore trending movies and write reviews. Logged in users can Add, Edit or Delete their reviews. Integrated email notifications via SMTP. The site is fully responsive.",
        technologies: ["Django", "Python", " SQLite", "SMTP", "Bootstrap","CSS"],
        video: "/videos/movie.mp4", // Primary video demo
        fallbackImage: "",
        link: "#",
        github: "https://github.com/yourusername/ecommerce-app"
      },
      {
        id: 4,
        title: "AuraMart - E-Commerce Web Application",
        description: "Built a E-commerce and discover platform using Python Django . User can explore trending Products ,write Review and Buy Products. Logged in user can Add product to the cart , Edit the quantity , Delete the product form cart , Pay payment through Razorpay (Payment Gateway) ,User can get emails through SMTP. The site is responsive",

        technologies: ["Django", "Python", "MYSQL", "SMTP", "Bootstrap", "CSS","Razorpay"],
        video: "/videos/Ecommerce.mp4", // Primary video demo
        fallbackImage: "",
        link: "#",
        github: "https://github.com/yourusername/ecommerce-app"
      },
      {
        id: 6,
        title: "NeuroMend Health & Wellness",
         description: "Developed a full-stack health application with user authentication, allowing users to register, login through Google Authentication, and track their wellness metrics & Implemented features like health metrics logging, activity tracking, nutrition planning, and goal setting using Django backend with JavaScript for dynamic UI",
        technologies: ["Django", "Python", " SQLite", "SMTP", "Bootstrap","CSS","Chart.js","Google Authentication (OAuth 2.0)",],
        video: "/videos/Health.mp4", // Primary video demo
        fallbackImage: "",
        link: "#",
        github: "https://github.com/yourusername/ecommerce-app"
      },
      
      // More dynamic projects...
    ]
  };

  const handleCardClick = (githubUrl) => {
    window.open(githubUrl, '_blank');
  };

 return (
    <section id="projects" className="projects-section">
      <h2 className="section-title1">My Projects</h2>
      
      {Object.entries(projects).map(([category, projectList]) => (
        <div key={category} className="projects-category">
          <h3>{category === 'static' ? 'Static Websites' : 'Dynamic Applications'}</h3>
          <div className="projects-grid">
            {projectList.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-media">
                  {project.video ? (
                    <video 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      controls
                      poster={project.fallbackImage}
                    >
                      <source src={project.video} type="video/mp4" />
                      <img src={project.fallbackImage} alt={project.title} />
                    </video>
                  ) : (
                    <img src={project.fallbackImage} alt={project.title} />
                  )}
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.technologies.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.link && (
                      <a 
                        href={project.link} 
                        className="demo-link"
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                    )}
                    <a 
                      href={project.github} 
                      className="github-link"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Projects;