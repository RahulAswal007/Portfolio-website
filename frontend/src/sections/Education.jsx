
import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarDays,
} from "lucide-react";

const education = [
  {
    period: "2023 – 2027",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering (Cybersecurity)",
    institution: "Graphic Era University",
    location: "Dehradun, Uttarakhand",
    score: "CGPA: 7.6",
    icon: GraduationCap,
    current: true,
  },
];

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY ACADEMIC BACKGROUND</span>
          <h2>Education & <span>Learning</span></h2>
          <p>
            My academic journey and educational qualifications.
          </p>
        </motion.div>

        <div className="education-timeline">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="education-item"
                key={item.period}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="education-marker">
                  <Icon size={22} />
                </div>

                <div className="education-card">
                  <div className="education-card-top">
                    <span className="education-period">
                      <CalendarDays size={15} />
                      {item.period}
                    </span>

                    {item.current && (
                      <span className="education-status">
                        CURRENTLY PURSUING
                      </span>
                    )}
                  </div>

                  <h3>{item.degree}</h3>
                  <h4>{item.field}</h4>
                  <p className="education-institution">
                    {item.institution}
                    {item.location && ` • ${item.location}`}
                  </p>

                  <div className="education-score">
                    {item.score}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
