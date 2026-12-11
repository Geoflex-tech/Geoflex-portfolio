const experiences = [
  {
    role: "SIWES Trainee",
    organization: "Cloudsync Enterprise",
    period: "February – September 2026",
    category: "Professional Experience",
    description:
      "Completed my industrial training with a focus on software development, while also gaining exposure to networking and cybersecurity.",
    highlights: [
      "Worked on software development tasks.",
      "Gained practical experience with modern development tools.",
      "Learned about networking and cybersecurity practices.",
    ],
  },
  {
    role: "President",
    organization: "NACOS, Karl Kumm University Vom Chapter",
    period: "2026",
    category: "Leadership",
    description:
      "Served as the first president of the NACOS chapter at Karl Kumm University Vom, contributing to the establishment and development of the chapter.",
    highlights: [
      "Contributed to establishing the chapter's structure.",
      "Led executive activities and student engagement.",
      "Supported the development of the chapter constitution and digital presence.",
    ],
  },
  {
    role: "ICT Director",
    organization: "NACOS Plateau State",
    period: "2026 – Present",
    category: "Technology Leadership",
    description:
      "Serving in a technology leadership role, contributing to digital initiatives and the growth of the computing community across Plateau State.",
    highlights: [
      "Supporting technology-driven initiatives.",
      "Promoting collaboration within the computing community.",
    ],
  },
  {
    role: "Volunteer",
    organization: "Jos Tech Fest 2026",
    period: "November 2026",
    category: "Community Involvement",
    description:
      "Participated as a volunteer at Jos Tech Fest, connecting with technology professionals, learning from industry experiences, and engaging with the local tech ecosystem.",
    highlights: [
      "Supported the event as a volunteer.",
      "Connected with developers and technology professionals.",
      "Gained exposure to the wider tech community.",
    ],
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY JOURNEY</span>
          <h2>Experience & Leadership</h2>
          <p>
            Every opportunity has been a chance to learn, contribute, and grow.
            Here's a look at some of the experiences shaping my journey.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-card" key={index}>
              <div className="experience-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-content">
                <div className="experience-meta">
                  <span className="experience-category">
                    {item.category}
                  </span>
                  <span className="experience-period">
                    {item.period}
                  </span>
                </div>

                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>

                <p>{item.description}</p>

                <ul>
                  {item.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;