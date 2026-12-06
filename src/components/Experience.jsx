import { useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const PREVIEW_WIDTH = 280;
const PREVIEW_EST_HEIGHT = 350;
const CURSOR_OFFSET = 18;
const VIEWPORT_PADDING = 16;

const experiences = [
  {
    period: "DEC 2026 — PRESENT",
    role: "GOOGLE STUDENT AMBASSADOR",
    organization:
      "GOOGLE STUDENT AMBASSADOR PROGRAM (INDIA) · INTERNSHIP — CAMPUS AMBASSADOR",
    meta: "Google Student Ambassador 2026 (Semester 2) · Roorkee, Uttarakhand, India · GID: 18787 · Implementation Partner: Communique Marketing Solutions Pvt. Ltd.",
    logo: "gemini",
    linkedinPost: {
      url: "https://lnkd.in/p/gsFQtJU9",
      label: "View LinkedIn Post",
      poster: "/images/google-student-ambassador-poster.png",
      posterAlt: "Google Student Ambassador 2026 announcement poster",
    },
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
  const shouldReduceMotion = useReducedMotion();
  const [hoveredPost, setHoveredPost] = useState(null);
  const [posterError, setPosterError] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.5 });

  const canTrackCursor = () =>
    typeof window !== "undefined" &&
    !shouldReduceMotion &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const updatePreviewPosition = (clientX, clientY) => {
    const maxX = window.innerWidth - PREVIEW_WIDTH - VIEWPORT_PADDING;
    const maxY = window.innerHeight - PREVIEW_EST_HEIGHT - VIEWPORT_PADDING;

    const nextX =
      clientX + CURSOR_OFFSET + PREVIEW_WIDTH + VIEWPORT_PADDING >
      window.innerWidth
        ? Math.max(VIEWPORT_PADDING, clientX - PREVIEW_WIDTH - CURSOR_OFFSET)
        : Math.min(maxX, clientX + CURSOR_OFFSET);

    const nextY = Math.max(
      VIEWPORT_PADDING,
      Math.min(maxY, clientY + CURSOR_OFFSET)
    );

    rawX.set(nextX);
    rawY.set(nextY);
  };

  const handlePostEnter = (post, event) => {
    if (!canTrackCursor()) return;
    setPosterError(false);
    updatePreviewPosition(event.clientX, event.clientY);
    setHoveredPost(post);
  };

  const handlePostMove = (event) => {
    if (!hoveredPost || !canTrackCursor()) return;
    updatePreviewPosition(event.clientX, event.clientY);
  };

  const handlePostLeave = () => {
    setHoveredPost(null);
  };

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

              {item.linkedinPost && (
                <div className="experience-actions">
                  <a
                    href={item.linkedinPost.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="experience-linkedin-link"
                    onMouseEnter={(e) => handlePostEnter(item.linkedinPost, e)}
                    onMouseMove={handlePostMove}
                    onMouseLeave={handlePostLeave}
                  >
                    <svg
                      className="experience-linkedin-icon"
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                    <span>{item.linkedinPost.label}</span>
                  </a>
                </div>
              )}
            </div>

            <div className="experience-index">
              {String(index + 1).padStart(2, "0")}
            </div>
          </motion.article>
        ))}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {hoveredPost && !posterError && (
              <motion.div
                className="experience-poster-preview"
                style={{ x: smoothX, y: smoothY }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              >
                <img
                  src={hoveredPost.poster}
                  alt={hoveredPost.posterAlt}
                  loading="eager"
                  decoding="async"
                  onError={() => setPosterError(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}