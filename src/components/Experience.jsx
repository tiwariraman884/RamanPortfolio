import { motion } from "framer-motion";

const experiences = [
  {
    period: "DEC 2026 — PRESENT",
    role: "GOOGLE STUDENT AMBASSADOR",
    organization:
      "GOOGLE STUDENT AMBASSADOR PROGRAM (INDIA) · INTERNSHIP — CAMPUS AMBASSADOR",
    meta: "Google Student Ambassador 2026 (Semester 2) · Roorkee, Uttarakhand, India · GID: 18787 · Implementation Partner: Communique Marketing Solutions Pvt. Ltd.",
    logo: "gemini",
    description:
      "Selected as a Google Student Ambassador 2026, focused on Gemini AI adoption, campus leadership, community building, student engagement, and responsible AI awareness.",
    responsibilities: [
      "Promote AI literacy and practical applications of Google Gemini.",
      "Organize interactive workshops and campus engagement activities.",
      "Encourage peer-to-peer learning and community development.",
      "Foster responsible AI adoption among students.",
    ],
    skills: [
      "Artificial Intelligence",
      "Google Gemini",
      "Generative AI",
      "Leadership",
      "Community Building",
      "Public Speaking",
      "Product Advocacy",
      "Communication",
    ],
  },
  {
    period: "JUL 2026 — SEP 2026",
    role: "FULL-STACK WEB DEVELOPMENT INTERN",
    organization: "UNIFIED MENTOR",
    description:
      "Completed a structured internship focused on HTML, CSS, JavaScript, React.js, Node.js, and Tailwind CSS — building frontend and backend workflows for practical web applications, including API integration and responsive UI implementation.",
  },
  {
    period: "2026 — PRESENT",
    role: "PROJECT-BASED WEB DEVELOPMENT",
    organization: "AI · WEB DEVELOPMENT · MACHINE LEARNING",
    description:
      "Building practical web projects across artificial intelligence, machine learning, frontend development, backend APIs, and full-stack workflows.",
  },
  {
    period: "2026",
    role: "TEAM LEAD — SMART INDIA HACKATHON (SIH)",
    organization: "SIX-MEMBER TECHNICAL TEAM",
    description:
      "Led a six-member team, coordinating collaboration, task allocation, and solution development.",
  },
  {
    period: "2026",
    role: "TEAM LEAD — IBM Z DATATHON",
    organization: "SIX-MEMBER TECHNICAL TEAM",
    description:
      "Led a six-member team while developing an AI/ML-based credit card fraud detection system with a Random Forest model and FastAPI prediction backend.",
  },
  {
    period: "2025 — PRESENT",
    role: "TECHNICAL LEARNING & DEVELOPMENT",
    organization: "JAVASCRIPT · REACT · BACKEND · DSA",
    description:
      "Continuously strengthening programming fundamentals and modern development skills through structured learning, coding practice, and hands-on projects.",
  },
];

export default function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-header">
        <div className="section-label">
          <span>05</span>
          <h2>Experience</h2>
        </div>

        <p className="experience-intro">
          My experience so far has been shaped by building projects,
          leading technical teams, participating in competitions, and
          learning by solving real engineering problems.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((item, index) => (
          <motion.article
            key={`${item.role}-${index}`}
            className="experience-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="experience-period">
              {item.period}
            </div>

            <div className="experience-main">
              <div className="experience-role-row">
                {item.logo === "gemini" && (
                  <span className="experience-logo" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="gemini-sparkle-grad"
                          x1="0"
                          y1="0"
                          x2="24"
                          y2="24"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#4285F4" />
                          <stop offset="50%" stopColor="#9B72CB" />
                          <stop offset="100%" stopColor="#D96570" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M12 2C12.4 7.3 16.7 11.6 22 12C16.7 12.4 12.4 16.7 12 22C11.6 16.7 7.3 12.4 2 12C7.3 11.6 11.6 7.3 12 2Z"
                        fill="url(#gemini-sparkle-grad)"
                      />
                    </svg>
                  </span>
                )}
                <h3>{item.role}</h3>
              </div>

              <p className="experience-org">
                {item.organization}
              </p>

              {item.meta && (
                <p className="experience-meta">
                  {item.meta}
                </p>
              )}

              <p className="experience-description">
                {item.description}
              </p>

              {item.responsibilities && item.responsibilities.length > 0 && (
                <div className="experience-responsibilities-wrap">
                  <p className="experience-sublabel">Key Responsibilities</p>
                  <ul className="experience-responsibilities">
                    {item.responsibilities.map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.skills && item.skills.length > 0 && (
                <ul className="experience-skills" aria-label="Skills">
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="experience-index">
              {String(index + 1).padStart(2, "0")}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}