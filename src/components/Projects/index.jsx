import { useState } from "react"
import { FiExternalLink } from "react-icons/fi"
import { FaGithub } from "react-icons/fa"
import { SiRolldown } from "react-icons/si"
import { GiUpgrade } from "react-icons/gi"
import { FaCss3, FaHtml5, FaBootstrap, FaPython, FaReact, FaNodeJs, FaBrain } from "react-icons/fa"
import { FaCss3Alt } from "react-icons/fa"
import { IoLogoJavascript } from "react-icons/io5"
import { BsJavascript } from "react-icons/bs"
import { SiDjango, SiExpress, SiMongodb, SiSqlite } from "react-icons/si"
import { motion } from "framer-motion"
import { staggerContainer, staggerItem, viewport } from "../useScrollReveals"


import ecom        from "../../assets/ecom.png"
import plant       from "../../assets/plant.png"
import aiproduct   from "../../assets/ai product.png"
import spotify     from "../../assets/spotify.png"
import appsearch   from "../../assets/appsearch.png"
import chart       from "../../assets/chats.png"
import game        from "../../assets/game.png"
import headandtail from "../../assets/headandtial.png"
import job         from "../../assets/job.png"
import lineargradient from "../../assets/lineargradient.png"
import showandhide from "../../assets/showandhide.png"
import timeline    from "../../assets/timeline.png"
import createtask  from "../../assets/createtask.png"
import travelbook  from "../../assets/travelbook.png"

import "./index.css"

const techIcons = {
  HTML:       <FaHtml5       title="HTML"       />,
  CSS:        <FaCss3        title="CSS"        />,
  JavaScript: <BsJavascript  title="JavaScript" />,
  React:      <FaReact       title="React"      />,
  "Node.js":  <FaNodeJs      title="Node.js"    />,
  Express:    <SiExpress     title="Express"    />,
  MongoDB:    <SiMongodb     title="MongoDB"    />,
  Bootstrap:  <FaBootstrap   title="Bootstrap"  />,
  Python:     <FaPython      title="Python"     />,
  Django:     <SiDjango      title="Django"     />,
  SQLite:     <SiSqlite      title="SQLite"     />,
  AI:         <FaBrain       title="AI / LLM"   />,
}

const allProjects = [
  {
    id: 1,
    title: "E-Commerce App",
    image: ecom,
    description:
      "Responsive online shopping app with product search, rating/price filters, cart management, and Razorpay payment integration.",
    tech: ["HTML","CSS","JavaScript","React","Node.js","Express","MongoDB"],
    demo:   "https://msc-abi-ecom-client-react6374.vercel.app",
    github: "https://github.com/abishek1405?tab=repositories",
    featured: true,
  },
  {
    id: 2,
    title: "AI Medicinal Plant Search",
    image: plant,
    description:
      "Medicinal plant showcase with smart search and an integrated LLM assistant that suggests plants based on user health queries.",
    tech: ["HTML","CSS","JavaScript","React","Node.js","Express","MongoDB","AI"],
    demo:   "https://medicineplantclient.vercel.app/",
    github: "https://github.com/abishek1405?tab=repositories",
    featured: true,
  },
  {
    id: 3,
    title: "Product Discovery AI",
    image: aiproduct,
    description:
      "Smart product search for electronics — phones, laptops, tablets, and headphones — powered by OpenAI LLM API.",
    tech: ["HTML","CSS","JavaScript","React","Node.js","Express","AI"],
    demo:   "https://discvrai-product-discovery-ai.vercel.app/",
    github: "https://github.com/abishek1405?tab=repositories",
    featured: true,
  },
  {
    id: 4,
    title: "Spotify Clone",
    image: spotify,
    description:
      "MERN-stack music streaming app. Browse and play 21 songs; audio served via Express, metadata managed in MongoDB.",
    tech: ["HTML","CSS","JavaScript","React","Node.js","Express","MongoDB"],
    demo:   "https://spotifymini-rho.vercel.app/",
    github: "https://github.com/abishek1405?tab=repositories",
    featured: true,
  },
  {
    id: 5,
    title: "Online Travel Reservation",
    image: travelbook,
    description:
      "Client travel booking app with place-search API and Twilio SMS notifications for booking confirmations.",
    tech: ["HTML","CSS","JavaScript","Bootstrap","Python","Django","SQLite"],
    demo:   "https://manthra-cabs.com/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 6,
    title: "Online Job Finder",
    image: job,
    description:
      "Job search application for browsing listings and getting relevant role suggestions, built with React.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi37.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 7,
    title: "Image Guessing Game",
    image: game,
    description:
      "Fun image-matching game — a random category is shown and users pick the correct image. Right picks score, wrong ones end the game.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi26.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 8,
    title: "Task Management App",
    image: createtask,
    description:
      "Add, categorise, and filter daily tasks dynamically using React state management.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi42.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 9,
    title: "Category-Based App Search",
    image: appsearch,
    description:
      "Search and explore mobile apps grouped into social, games, food, and news categories.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi19.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 10,
    title: "Show/Hide Layout Controller",
    image: showandhide,
    description:
      "Toggle top content, left sidebar, and right sidebar visibility via checkboxes using React state.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi38.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 11,
    title: "Linear Gradient Generator",
    image: lineargradient,
    description:
      "Pick two colours and instantly generate a CSS linear gradient background — built with React.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi41.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 12,
    title: "Interactive Timeline Viewer",
    image: timeline,
    description:
      "Chronological event timeline using React Chrono library with a clean structured visual interface.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi33.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 13,
    title: "Data Analytics Dashboard",
    image: chart,
    description:
      "Interactive data visualisation dashboard using the Recharts library for multiple chart types.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi32.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
  {
    id: 14,
    title: "Coin Toss Statistics Tracker",
    image: headandtail,
    description:
      "Coin toss simulator that tracks total trials, heads, and tails counts with live React state updates.",
    tech: ["HTML","CSS","JavaScript","React"],
    demo:   "https://abishekabi20.ccbp.tech/",
    github: "https://github.com/abishek1405?tab=repositories",
  },
]

function ProjectCard({ project, index }) {
  return (
    <div className="pc-card" style={{ animationDelay: `${index * 0.07}s` }}>
      {project.featured && <span className="pc-featured-badge">Featured</span>}

      <div className="pc-thumb">
        <img src={project.image} alt={project.title} className="pc-thumb-img" />
        <div className="pc-thumb-overlay">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-ol-btn pc-ol-demo"
            onClick={e => e.stopPropagation()}
          >
            <FiExternalLink size={13} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-ol-btn pc-ol-gh"
            onClick={e => e.stopPropagation()}
          >
            <FaGithub size={13} /> GitHub
          </a>
        </div>
      </div>

      <div className="pc-body">
        <h3 className="pc-title">{project.title}</h3>
        <p className="pc-desc">{project.description}</p>

        <div className="pc-tech-row">
          {project.tech.map(t => (
            <span key={t} className="pc-tech-badge">
              {techIcons[t] && <span className="pc-tech-icon">{techIcons[t]}</span>}
              {t}
            </span>
          ))}
        </div>

        <div className="pc-actions">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-btn pc-btn-demo"
          >
            <FiExternalLink size={13} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-btn pc-btn-gh"
          >
            <FaGithub size={13} /> GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

function Project() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? allProjects : allProjects.slice(0, 4)

  return (
    <section className="pc-section" id="projects">
      <div className="pc-header">
        <p className="pc-label">// my work</p>
        <h2 className="pc-heading">Projects</h2>
        <p className="pc-sub">Click any card or use the buttons to explore</p>
      </div>

      <motion.div className="pc-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={viewport}>
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </motion.div>

      <div className="pc-toggle-row">
        <button className="pc-toggle-btn" onClick={() => setShowAll(v => !v)}>
          {showAll
            ? <><GiUpgrade /> Show Less</>
            : <><SiRolldown /> See More ({allProjects.length - 4} more)</>}
        </button>
      </div>

      <div className="pc-alert">
        <span className="pc-alert-icon">💡</span>
        <p>
          These projects were completed during my development course. I've also built
          <strong> 20+ Django projects</strong> and <strong>15+ college academic projects</strong> as a
          freelancer. Explore my full work on{" "}
          <a href="https://github.com/abishek1405?tab=repositories" target="_blank" rel="noopener noreferrer">
            GitHub →
          </a>
        </p>
      </div>
    </section>
  )
}

export default Project