import React from "react";
import "../styles/home.css"
import Stars from "./Stars";
function Home() {
  return (
    <div className="PARANPM" id="home">
<Stars/>
      <div className="paragraphe">
        <p>Hi I'm</p>
      </div>

      <div className="Name">
        {"AMAL EL MANSOUR".split("").map((letter, i) => (
          <span key={i} className={letter === " " ? "space" : ""}>
            {letter}
          </span>
        ))}
      </div>

      <div className="home">
        <h1 className="title">
          Full Stack <span>MERN</span> Developer
        </h1>

        <h3 className="subtitle">
          Building modern web applications
        </h3>

        <p className="desc">
          Passionate about creating beautiful, functional web applications that solve real-world problems.
        </p>
      </div>

      <div className="cv-container">
        <button className="cv-btn">Download CV</button>
      </div>

    </div>
  );
}

export default Home;