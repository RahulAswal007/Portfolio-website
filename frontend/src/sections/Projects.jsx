
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Film,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FINAL YEAR MAJOR PROJECT",
    title: "CyberGuard AI",
    subtitle: "AI-Based Network Threat Detection Platform",
    description:
      "A full-stack cybersecurity monitoring platform designed to detect and classify network threats in real time using machine learning.",
    features: [
      "Ensemble ML pipeline using Random Forest and Isolation Forest.",
      "Detection of 14 threat categories, including DDoS, brute force and port scans.",
      "Live threat feed, GeoIP map and analytics dashboards.",
      "JWT authentication, OTP verification and audit logging.",
    ],
    technologies: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Scikit-learn",
      "Random Forest",
      "Isolation Forest",
      "WebSockets",
    ],
    icon: ShieldCheck,
    accent: "cyan",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "Movies-Time",
    subtitle: "Movie Discovery Web Application",
    description:
      "A responsive movie discovery application that allows users to explore trending movies, search titles and view detailed movie information.",
    features: [
      "Integrated TMDB API for real-time movie data.",
      "Browse trending movies and search by title.",
      "View movie descriptions, ratings and posters.",
      "Dynamic routing and smooth UI animations.",
    ],
    technologies: [
      "React",
      "TMDB API",
      "React Router",
      "Framer Motion",
    ],
    icon: Film,
    accent: "purple",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY RECENT WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of projects where I apply development,
            cybersecurity and problem-solving skills.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className={`project-card project-${project.accent}`}
                key={project.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <div className="project-main">
                  <div className="project-topline">
                    <span className="project-number">
                      {project.number}
                    </span>
                    <span className="project-category">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <a
                    className="project-github-link"
                    href="https://github.com/RahulAswal007"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Profile <ArrowUpRight size={17} />
                  </a>
                </div>

                <div className="project-details">
                  <h5>KEY FEATURES</h5>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <h5 className="project-tech-heading">
                    TECHNOLOGIES USED
                  </h5>

                  <div className="project-tech-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
