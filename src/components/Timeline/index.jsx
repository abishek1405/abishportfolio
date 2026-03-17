import "./index.css"
import { FaHtml5 } from "react-icons/fa6"
import { IoLogoCss3, IoLogoJavascript } from "react-icons/io5"
import { FaBootstrap, FaPython, FaReact, FaNodeJs } from "react-icons/fa"
import { BsFiletypeSql } from "react-icons/bs"
import { SiDjango, SiExpress, SiMongodb } from "react-icons/si"

const techBadges = {
  HTML:       <span className="badge text-bg-dark"><FaHtml5 /> HTML</span>,
  CSS:        <span className="badge text-bg-dark"><IoLogoCss3 /> CSS</span>,
  JavaScript: <span className="badge text-bg-dark"><IoLogoJavascript /> JavaScript</span>,
  Bootstrap:  <span className="badge text-bg-dark"><FaBootstrap /> Bootstrap</span>,
  Python:     <span className="badge text-bg-dark"><FaPython /> Python</span>,
  SQL:        <span className="badge text-bg-dark"><BsFiletypeSql /> SQL</span>,
  Django:     <span className="badge text-bg-dark"><SiDjango /> Django</span>,
  React:      <span className="badge text-bg-dark"><FaReact /> React</span>,
  Node:       <span className="badge text-bg-dark"><FaNodeJs /> Node.js</span>,
  Express:    <span className="badge text-bg-dark"><SiExpress /> Express</span>,
  MongoDB:    <span className="badge text-bg-dark"><SiMongodb /> MongoDB</span>,
}

const timelineData = [
  {
    year: "2024 – 2026",
    role: "MERN Stack Development Program",
    place: "Hyderabad, India",
    projectLabel: "Certification",
    projectTitle: "Certified MERN Stack Developer — NxtWave",
    description:
      "Pursuing advanced full-stack training through the NxtWave MERN Stack Program. Built modern, scalable web applications covering the complete stack from UI to database.",
    tech: ["HTML","CSS","JavaScript","Bootstrap","Python","SQL","Django","React","Node","Express","MongoDB"],
  },
  {
    year: "2023 – 2024",
    role: "Freelance Full-Stack Developer",
    place: "Panruti, Tamil Nadu",
    projectLabel: "Client Projects",
    projectTitle: "20+ Real-World Projects Delivered",
    description: "Worked on multiple real-world web development projects including:",
    points: [
      "Matrimonial Website — user registration, profile creation, and matchmaking platform.",
      "Retired Police Pension Management System — pension records and financial data management.",
      "Academic Projects — 15+ Django-based student projects with full-stack solutions.",
    ],
    tech: ["HTML","CSS","JavaScript","Bootstrap","Python","SQL","Django"],
  },
  {
    year: "2021 – 2023",
    role: "Master of Science in Computer Science",
    place: "Thanjavur, Tamil Nadu",
    projectLabel: "Thesis Project",
    projectTitle: "Machine Learning Sentiment Text Analysis",
    description:
      "Developed a web app that classifies emotions (Happy, Normal, Sad) from user text using ML. Stores daily sentiment data and generates daily, weekly, and monthly analytical reports.",
    tech: ["HTML","CSS","JavaScript","Bootstrap","Python","SQL","Django"],
  },
  {
    year: "2018 – 2021",
    role: "Bachelor of Science in Computer Science",
    place: "Cuddalore, Tamil Nadu",
    projectLabel: "Final Year Project",
    projectTitle: "Responsive Mobile Showcase Website",
    description:
      "Built a responsive site for exploring and comparing smartphones — specifications, features, and pricing displayed in a clean, user-friendly interface.",
    tech: ["HTML","CSS","JavaScript"],
  },
]

const Timeline = () => {
  return (
    <div className="timeline-section" id="experience">
      <h1 className="timeline-title">Journey</h1>
      <p className="timeline-subtitle">// education · experience · milestones</p>

      <div className="timeline">
        {timelineData.map((item, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot" />
            <span className="timeline-year">{item.year}</span>

            <div className="timeline-content">
              {/* Header */}
              <div className="tc-header">
                <h3 className="tc-role">{item.role}</h3>
                <p className="tc-place">{item.place}</p>
              </div>

              <div className="tc-divider" />

              {/* Project highlight */}
              <p className="tc-project-label">{item.projectLabel}</p>
              <p className="tc-project-title">{item.projectTitle}</p>

              {/* Description */}
              <p className="description">{item.description}</p>

              {/* Bullet points (freelance only) */}
              {item.points && (
                <div className="points-continer">
                  {item.points.map((pt, j) => (
                    <div className="points" key={j}>{pt}</div>
                  ))}
                </div>
              )}

              {/* Tech badges */}
              <div className="Skils-container">
                {item.tech.map(t => (
                  <span key={t}>{techBadges[t]}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline