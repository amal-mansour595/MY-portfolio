import React from "react";
import "../styles/contact.css";
import IconContact from "./IconContact";

function Contact() {
  return (
    <section className="contact-section" id="contact">
<IconContact/>
      <h2 className="contact-title">
        Get In <span>Touch</span>
      </h2>

      <p className="contact-subtitle">
        Have a project in mind or want to collaborate? I'd love to hear from you!
      </p>

      <div className="contact-container">

        {/* LEFT */}
        <div className="contact-left">
          <h3>Let’s Connect 🚀</h3>

          <p>
            I’m always open to discussing new opportunities and interesting projects.
          </p>

          <div className="info">
            <p>📧 Email: mansouramal595@gmail.com</p>
            <p>📞 Phone: +216-**-***-***</p>
            <p>📍 Location: Tunisia</p>
          </div>

          <div className="socials">
            <span>🐙</span>
            <span>💼</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-right">

          <form>
            <input type="text" placeholder="Your full name" />
            <input type="email" placeholder="your.email@example.com" />
            <textarea placeholder="Tell me about your project..."></textarea>

            <button type="submit">
              📩 Send Message
            </button>
          </form>

        </div>

      </div>

      {/* ✨ FLOATING ICONS */}
      <div className="floating-icons">
        <span className="icon mail">✉️</span>
        <span className="icon send">📩</span>
        <span className="icon chat">💬</span>
      </div>

    </section>
  );
}

export default Contact;