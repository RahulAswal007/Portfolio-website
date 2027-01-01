import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send your message.");
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* SECTION HEADING */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <p>
            Have an opportunity, project idea or just want to talk
            about technology? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-small-label">
              CONTACT INFORMATION
            </span>

            <h3>Let's start a conversation.</h3>

            <p className="contact-info-description">
              I'm open to internship opportunities, collaborations
              and discussions around software development and cybersecurity.
            </p>

            {/* EMAIL */}
            <a
              href="mailto:aswalrahul31@gmail.com"
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email</span>
                <strong>aswalrahul31@gmail.com</strong>
              </div>
            </a>

            {/* LOCATION */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <strong>Dehradun, Uttarakhand, India</strong>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="contact-socials">
              <span className="contact-socials-label">
                FIND ME ONLINE
              </span>

              <div className="contact-socials-links">

                <a
                  href="https://github.com/RahulAswal007"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                >
                  <span className="social-name">GitHub</span>
                  <span className="social-arrow">↗</span>
                </a>

                <a
                  href="https://linkedin.com/in/Rahulaswal25"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn profile"
                >
                  <span className="social-name">LinkedIn</span>
                  <span className="social-arrow">↗</span>
                </a>

              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-form-heading">
              <MessageCircle size={22} />
              <h3>Send me a message</h3>
            </div>

            <div className="contact-input-row">

              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Your Email</label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status === "success" && (
              <p className="contact-success">
                Your message has been sent successfully!
              </p>
            )}

            {status && status !== "success" && (
              <p className="contact-error">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

          </motion.form>
        </div>
      </div>
    </section>
  );
}