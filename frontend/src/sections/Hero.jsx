
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  ShieldCheck,
  Code2,
  Terminal,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            Open to internships and opportunities
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-title">
            Rahul
            <span>Aswal.</span>
          </h1>

          <h2 className="hero-subtitle">
            Full Stack Developer
            <span> & </span>
            Cybersecurity Enthusiast
          </h2>

          <p className="hero-description">
            I build modern web applications and explore cybersecurity,
            AI-powered threat detection, and secure software engineering.
            My goal is to create technology that is both useful and secure.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Projects
              <ArrowRight size={19} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              download="Rahul_Aswal_Resume.pdf"
              className="secondary-button"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <a
              href="https://github.com/RahulAswal007"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub →
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn →
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE CARD */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="profile-card">
            <div className="card-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>

              <span className="card-filename">rahul_profile.js</span>
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </p>

              <p className="code-indent">
                name: <span className="code-green">"Rahul Aswal"</span>,
              </p>

              <p className="code-indent">
                education: <span className="code-green">"B.Tech CSE"</span>,
              </p>

              <p className="code-indent">
                specialization:{" "}
                <span className="code-green">"Cyber Security"</span>,
              </p>

              <p className="code-indent">interests: [</p>

              <p className="code-indent code-double-indent">
                <span className="code-green">"Full Stack"</span>,
              </p>

              <p className="code-indent code-double-indent">
                <span className="code-green">"AI & Security"</span>
              </p>

              <p className="code-indent">],</p>

              <p className="code-indent">
                mindset:{" "}
                <span className="code-green">"Always Learning"</span>
              </p>

              <p>{"};"}</p>
            </div>

            <div className="profile-divider" />

            <div className="profile-features">
              <div className="feature-card">
                <ShieldCheck size={28} />
                <h3>Cybersecurity</h3>
                <p>Threat Detection & Analysis</p>
              </div>

              <div className="feature-card">
                <Code2 size={28} />
                <h3>Development</h3>
                <p>Modern Web Applications</p>
              </div>
            </div>

            <div className="card-footer">
              <Terminal size={15} />
              <span>Building. Securing. Learning.</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to About section"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
