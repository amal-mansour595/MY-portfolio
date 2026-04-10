import React from "react";
import "../styles/skils.css";

function Skils() {
  return (
    <section className="skills-section" id="skills">

      <h2 className="skills-title">
        My <span id="#skills">Skills</span>
      </h2>

      <div className="skills-container">

        {/* CARD 1 */}
        <div className="skills-card">
          <h3>💻 Technical Skills</h3>

          <h4>Languages</h4>
          <div className="skills-list">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>PHP</span>
           
          </div>

          <h4>Frontend</h4>
          <div className="skills-list">
            <span>React</span>
            <span>Redux</span>
            <span>Vue</span>
            <span>Next.js</span>
            <span>Tailwind</span>
            <span>Bootstrap</span>
          </div>

          <h4>Backend & DB</h4>
          <div className="skills-list">
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="skills-card">
          <h3>🧠 Soft Skills</h3>

          <ul>
            <li>Problem-solving & analytical thinking</li>
            <li>Project management</li>
            <li>Adaptability</li>
            <li>Teamwork</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div className="skills-card">
          <h3>🌍 Languages</h3>

          <ul>
            <li>Arabic</li>
            <li>French</li>
            <li>English</li>
            
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Skils;