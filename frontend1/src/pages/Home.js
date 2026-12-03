import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

function Home() {
  const courses = [
    {
      
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build modern websites.",
    },
    {
      
      title: "Graphic Design",
      description: "Develop your creativity and learn professional graphic design.",
    },
    {
      
      title: "cyber Security",
      description: "Learn about cybersecurity principles and practices.",
    },
    {
      
      title: "ethical Hacking",
      description: "Learn how to protect systems and networks from cyber threats.",
    },
    {
      
      title: "Video Editing",
      description: "Create professional videos using modern editing tools.",
    },
    {
      
      title: "Languages",
      description: "Improve your communication skills with language courses.",
    },
  ];

  return (
    <div className="home-page">

      
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO top TRAINING CENTER</span>

          <h1>
            Build Your Skills.
            <br />
            <span>Shape Your Future.</span>
          </h1>

          <p>
            Discover your potential, learn practical skills, and prepare
            yourself for a successful future with our professional courses.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="hero-btn">
              Register Now 
            </Link>

            <a href="#courses" className="hero-btn secondary-btn">
              Explore Courses
            </a>
          </div>
        </div>
      </section>

     
      <section className="about-section">
        <div className="section-heading">
          <span>ABOUT US</span>
          <h2>Learn Today, Lead Tomorrow</h2>
          <p>
            We provide practical training opportunities to help students
            develop valuable skills and achieve their goals.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <h3> Quality Education</h3>
            <p>Learn useful skills through structured training programs.</p>
          </div>

          <div className="about-card">
            <h3> Experienced Trainers</h3>
            <p>Develop your knowledge with guidance from instructors.</p>
          </div>

          <div className="about-card">
            <h3> Practical Skills</h3>
            <p>Build skills that can support your education and career.</p>
          </div>
        </div>
      </section>

     
      <section className="courses-section" id="courses">
        <div className="section-heading">
          <span>OUR COURSES</span>
          <h2>Explore Our Popular Courses</h2>
          <p>Choose a course and start building your future.</p>
        </div>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Link to="/register">Register Now </Link>
            </div>
          ))}
        </div>
      </section>

     

      

    </div>
  );
}

export default Home;