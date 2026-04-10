import React from "react";
import "../styles/about.css";
import amalImg from "../image/amal.jpg";

function About({ toggleTheme }) {
  return (
    <section className="about-section" id="about">

      {/* TITLE */}
      <h2 className="about-title">
        About <span>Me</span>
      </h2>

      {/* CARD */}
      <div className="about-card">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <img src={amalImg} alt="Amal" />
        </div>

        {/* RIGHT TEXT */}
        <div className="about-right">
          <h3>Hello! I'm Amal ElMansour 👋</h3>

          <p>
            I am a <span>Full Stack JavaScript Developer</span> passionate about building
            modern, responsive, and user-friendly web applications.
          </p>

          <p>
            I work with <b>React, Node.js, Express, MongoDB</b> and I love turning
            ideas into real products with clean UI and smooth UX.
          </p>

          <p className="location">
            🇹🇳 Made with passion from Tunisia
          </p>

         
        </div>

      </div>
    </section>
  );
}

export default About;