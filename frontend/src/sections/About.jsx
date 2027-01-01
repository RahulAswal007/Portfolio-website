
import { motion } from "framer-motion";
import {
  GraduationCap,
  ShieldCheck,
  Code2,
  BrainCircuit,
  Target,
  ArrowUpRight,
} from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building responsive and practical web applications.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Exploring threat detection, network security and system protection.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description: "Applying intelligent techniques to solve real-world problems.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET TO KNOW ME</span>
          <h2>
            About <span>Me</span>
          </h2>
          <p>
            A developer focused on building, learning and securing technology.
          </p>
        </motion.div>

        <div className="about-grid">

          {/* INTRODUCTION */}
          <motion.div
            className="about-intro-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-icon">
              <GraduationCap size={28} />
            </div>

            <h3>Hello, I'm Rahul Aswal.</h3>

            <p>
              I'm pursuing a Bachelor of Technology in Computer Science
              and Engineering with a specialization in Cyber Security
              at Graphic Era (Deemed to be University).
            </p>

            <p>
              I'm passionate about software development and cybersecurity.
              I enjoy creating applications, understanding how systems work,
              and exploring ways to make technology more secure.
            </p>

            <p>
              My current focus is strengthening my full-stack development
              skills while working on cybersecurity projects involving
              AI-powered threat detection and security monitoring.
            </p>

            <a href="#projects" className="about-link">
              Explore my work <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* INTERESTS */}
          <motion.div
            className="about-interests"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-card-label">WHAT I WORK ON</span>

            {interests.map((item) => {
              const Icon = item.icon;

              return (
                <div className="interest-item" key={item.title}>
                  <div className="interest-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}

            <div className="about-goal">
              <Target size={22} />
              <div>
                <h4>My Goal</h4>
                <p>
                  To grow as a developer and security professional by
                  building useful, reliable and secure technology.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
