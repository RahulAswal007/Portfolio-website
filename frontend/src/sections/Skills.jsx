
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Server,
  ShieldCheck,
  BrainCircuit,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Programming Languages",
    description: "Languages I use to solve problems and build applications.",
    skills: ["C", "C++", "Java", "Python"],
  },
  {
    icon: Globe,
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend & Database",
    description: "Developing server-side applications and working with data.",
    skills: ["Python", "Flask", "Node.js", "Express.js", "MySQL"],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Exploring system security, networks and threat detection.",
    skills: [
      "Linux",
      "Computer Networking",
      "Security Fundamentals",
      "Log Analysis",
      "Threat Detection",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description: "Applying machine learning techniques to security problems.",
    skills: [
      "Machine Learning",
      "Random Forest",
      "Isolation Forest",
      "XGBoost",
    ],
  },
  {
    icon: Terminal,
    title: "Tools & Technologies",
    description: "Tools used during development and project work.",
    skills: ["Git", "GitHub", "VS Code", "PowerShell", "REST APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY TECHNICAL EXPERTISE</span>
          <h2>Skills & <span>Technologies</span></h2>
          <p>
            Technologies and tools I work with while building,
            learning and exploring new ideas.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>
                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
