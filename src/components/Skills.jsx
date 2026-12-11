import {
  Code2,
  Database,
  Globe,
  Palette,
  Terminal,
  Smartphone,
} from "lucide-react";

function Skills() {

  const skillGroups = [
    {
      title: "Frontend Development",
      icon: <Globe size={24} />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite"]
    },
    {
      title: "Backend & Database",
      icon: <Database size={24} />,
      skills: ["PHP", "MySQL", "Supabase", "REST APIs"]
    },
    {
      title: "Programming Tools",
      icon: <Terminal size={24} />,
      skills: ["Git", "GitHub", "VS Code", "XAMPP"]
    },
    {
      title: "Creative Technology",
      icon: <Palette size={24} />,
      skills: ["Video Editing", "Animation", "Digital Content Creation"]
    },
    {
      title: "Software Development",
      icon: <Code2 size={24} />,
      skills: ["Web Applications", "API Integration", "Responsive Design"]
    },
    {
      title: "Emerging Technologies",
      icon: <Smartphone size={24} />,
      skills: ["USSD Development", "AI Tools", "Digital Innovation"]
    }
  ];

  return (
    <section className="skills section-padding" id="skills">

      <div className="section-heading">
        <span className="section-label">WHAT I WORK WITH</span>
        <h2>My <span>Skills</span></h2>
        <p>Technologies, tools and creative abilities I work with.</p>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-card-header">
              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>{group.title}</h3>
            </div>

            <div className="skill-tags">
              {group.skills.map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;