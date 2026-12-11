import { ArrowUpRight, GraduationCap, Code2, Users } from "lucide-react";

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME </span> 
        <h2>About <span>Me</span></h2>
        <p>A little about my journey, passion and what drives me.</p>
      </div>

      <div className="about-container">

        <div className="about-content">
          <h3>
            Turning curiosity into
            <span> meaningful digital solutions.</span>
          </h3>

          <p>
            I'm Ezekiel Geoffrey Izam, an Information Technology student
            at Karl Kumm University, Vom, Nigeria, and a passionate
            software developer with a growing interest in technology
            and digital innovation.
          </p>

          <p>
            My journey in tech is driven by curiosity, continuous learning
            and the desire to build solutions that address real-world
            challenges. I enjoy working on web applications, exploring
            emerging technologies and transforming ideas into functional
            digital products.
          </p>

          <p>
            Beyond coding, I enjoy digital content creation, technology
            communities, leadership and collaborating with people who
            share a passion for innovation.
          </p>

          <a href="#contact" className="about-btn">
            Let's Work Together <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="about-cards">

          <div className="about-card">
            <div className="about-icon">
              <GraduationCap size={25} />
            </div>
            <h4>Education</h4>
            <p>Information Technology</p>
            <span>Karl Kumm University, Vom</span>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <Code2 size={25} />
            </div>
            <h4>Development</h4>
            <p>Software Development</p>
            <span>Building practical digital solutions</span>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <Users size={25} />
            </div>
            <h4>Leadership</h4>
            <p>Tech Community Leadership</p>
            <span>NACOS Leadership & Community Building</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;