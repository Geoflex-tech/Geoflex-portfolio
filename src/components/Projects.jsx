import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "NACOS KKU Vom Portal",
    description:
      "A web platform developed to support the activities, information sharing, and digital presence of the NACOS KKU Vom Chapter.",
    technologies: ["React", "JavaScript", "CSS", "Vercel"],
    status: "Live",
    link: "https://nacos-kkuvom.vercel.app/",
  },
  {
    title: "Zarazon Community Platform",
    description:
      "A community-focused platform designed to connect members and support community administration.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    status: "In Development",
  },
  {
    title: "Cloudsync SIWES Portal",
    description:
      "A collaborative portal project developed during my SIWES experience to support digital workflows.",
    technologies: ["React", "Vite", "Supabase"],
    status: "In Development",
  },
  {
    title: "PRB Prototype",
    description:
      "A prototype exploring USSD-based access to digital services, currently progressing through the Africa's Talking integration stage.",
    technologies: ["JavaScript", "Africa's Talking", "USSD"],
    status: "In Progress",
  },
  {
    title: "BuildX Xpay",
    description:
      "A fintech concept exploring a digital payment experience with a focus on simple and accessible transactions.",
    technologies: ["React", "JavaScript", "CSS"],
    status: "Concept",
  },
  {
    title: "Apartment Marketplace",
    description:
      "A property marketplace concept designed to make apartment discovery and listing easier.",
    technologies: ["React", "JavaScript", "CSS"],
    status: "In Development",
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY WORK</span>
          <h2>Projects I've Been Working On</h2>
          <p>
            A selection of projects, experiments, and ideas I'm building as I
            continue growing as a software developer.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={index}>
              <div className="project-card-top">
                <span className="project-number">
                  0{index + 1}
                </span>

                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-links">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ExternalLink size={18} />
                    <span>View Project</span>
                  </a>
                ) : (
                  <span className="project-coming-soon">
                    Project details coming soon
                  </span>
                )}

                <a
                  href="https://github.com/Geoflex-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                >
                  <FaGithub size={19} />
                </a>

                <ArrowUpRight size={18} className="project-arrow" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;