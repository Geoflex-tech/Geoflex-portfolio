import { ArrowUpRight, MapPin, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot"></span>
            SOFTWARE DEVELOPER & DIGITAL CREATOR
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Ezekiel Geoffrey
            <span className="hero-name"> Izam.</span>
          </h1>

          <h2>
            Turning Ideas Into
            <span> Digital Experiences.</span>
          </h2>

          <p className="hero-description">
            I'm an Information Technology student and software developer
            passionate about building practical digital solutions, exploring
            emerging technologies, and creating meaningful experiences through
            technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Connect
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`${import.meta.env.BASE_URL}Ezekiel_Geoffrey_Izam_CV.docx`}
              className="secondary-btn"
              download="Ezekiel_Geoffrey_Izam_CV.docx"
            >
              Download CV
              <Download size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>

            <a
              href="https://github.com/Geoflex-tech"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={16} />
            <span>Jos, Plateau State, Nigeria</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              className="hero-profile-image"
              src={`${import.meta.env.BASE_URL}Geoflex%20(2).jpg`}
              alt="Ezekiel Geoffrey Izam"
            />
            <span className="profile-image-orbit" aria-hidden="true"></span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span></span>
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

export default Hero;