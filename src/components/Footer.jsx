import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              GEOFLEX<span>.</span>
            </a>

            <p>
              Building ideas into digital experiences. Always learning,
              creating, and growing through technology.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Geoflex-tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.instagram.com/geoflex_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-message">
            <h3>Let's Connect</h3>
            <p>
              Interested in working together or discussing a tech idea?
              Feel free to reach out.
            </p>
            <a href="#contact" className="footer-contact-link">
              Get in touch <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Geoflex Tech World. All rights
            reserved.
          </p>

          <p className="footer-made">
            Built with <Heart size={14} /> by Geoflex
          </p>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;