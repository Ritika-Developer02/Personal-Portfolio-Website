import React from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
   <footer id="footer">

  <h2 className="footer-logo">PORTFOLIO</h2>

  <p className="footer-text">
    Building responsive and modern web applications
    with React.js.
  </p>

  <div className="footer-icons">

    <a
      href="https://github.com/Ritika-Developer02"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaGithub />
    </a>

    <a
      href=" https://www.linkedin.com/in/ritika-6ba420378/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaLinkedin />
    </a>

    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=chauhanritika1223@gmail.com">
      <FaEnvelope />
    </a>

  </div>

  <p className="footer-copy">
    © 2026 Ritika. All Rights Reserved.
  </p>

</footer>
  );
};

export default Footer;