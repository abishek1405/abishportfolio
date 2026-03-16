import "./index.css"
import { FaHtml5 } from "react-icons/fa6";
import { IoLogoCss3 } from "react-icons/io5";
import { IoLogoJavascript } from "react-icons/io5";
import { FaBootstrap } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { BsFiletypeSql } from "react-icons/bs";
import { SiDjango } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";




const timelineData = [
  {
    year: "2024 - 2026",
    title: "MERN Stack Development Program",
    description: "Currently pursuing advanced full-stack training through the NxtWave MERN Stack Program, focusing on building modern scalable web applications.",
    project:"Successfully completed training and certified as a MERN Stack Developer.",
    tech:["HTML","CSS","Java Script", "Bootstrap", "python","Django","SQL","React Js","Node Js","Express JS","Mongos DB"]
  },
  {
    year: "2023 - 2024",
    title: "Freelance Full-Stack Development",
    description: "Worked on multiple real-world web development projects including",
    project:"Worked on multiple real-world web development projects including:",
    tech:["HTML","CSS","Java Script", "Bootstrap", "python","Django","SQL","React Js","Node Js","Express JS","Mongos DB"]
  },
  {
    year: "2021 - 2023",
    title: "Master of Science in Computer Science",
    description: "Developed a web application that analyzes user text input and classifies emotions such as Happy, Normal, or Sad using machine learning techniques. The system stores daily user sentiment data in a database and provides analytical insights through time-based reports such as daily, weekly, and monthly sentiment analysis.",
    project:"Machine Learning Sentiment Text Analysis",
    tech:["HTML","CSS","Java Script", "Bootstrap", "python","Django","SQL"]
  },
  {
    year: "2018 - 2021",
    title: "Bachelor of Science in Computer Science",
    description: "Developed a responsive website that helps users explore and compare smartphone details to choose the best device for their needs. The platform displays specifications, features, and pricing information in a clean and user-friendly interface.",
    project:"Responsive Mobile Showcase Website",
    tech:["HTML","CSS","Java Script"]
  }
];

const Timeline = () => {
  return (
    <>
    <h1 className="timeline-title Head">Journey</h1>
    <div className="timeline">
        <div className="timeline-item">
            <div className="timeline-dot"></div>
                <div className="timeline-content">
                <h3 className="year-title">2024 - 2026</h3>
                <p className="title">MERN Stack Development Program</p>
                <p className="title-address">Hyderabad - India</p>
                <p className="mt-3">Currently pursuing advanced full-stack training through the NxtWave MERN Stack Program, focusing on building modern scalable web applications.</p>
                <p className="description"><span className="bold"></span>Successfully completed training and certified as a MERN Stack Developer.</p>
                <div className="Skils-container">
                    <span className="badge text-bg-dark"><FaHtml5 /> HTML</span>
                    <span className="badge text-bg-dark"><IoLogoCss3 /> CSS</span>
                    <span className="badge text-bg-dark"><IoLogoJavascript /> Java Script</span>
                    <span className="badge text-bg-dark"><FaBootstrap /> Bootstrap</span>
                    <span className="badge text-bg-dark"><FaPython /> Python</span>
                    <span className="badge text-bg-dark"><BsFiletypeSql /> SQL</span>
                    <span className="badge text-bg-dark"><SiDjango /> Django</span>
                    <span className="badge text-bg-dark"><FaReact /> React Js</span>
                    <span className="badge text-bg-dark"><FaNodeJs /> Node Js</span>
                    <span className="badge text-bg-dark"><SiExpress /> Expess Js</span>
                    <span className="badge text-bg-dark"><SiMongodb /> Mongo DB</span>
                </div>
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3 className="year-title">2023 - 2024</h3>
                <p className="title">Freelance Full-Stack Development</p>
                <p className="title-address">Panruti - Tamil Nadu</p>
                <p className="work-exp-para">Worked on multiple real-world web development projects including:</p>
                
                    <div className="points-continer">
                      <div className="points" role="alert">Matrimonial Website - A platform for user registration, profile creation, and matchmaking.</div>
                      <div className="points" role="alert">Retired Police Pension Management System - A system designed to manage pension records and financial data efficiently.</div>
                      <div className="points" role="alert">Academic Projects - Developed 15+ Django-based student projects, providing full-stack solutions including backend logic, database design, and frontend development.</div>
                    </div>
                
                <div className="Skils-container">
                    <span className="badge text-bg-dark"><FaHtml5 /> HTML</span>
                    <span className="badge text-bg-dark"><IoLogoCss3 /> CSS</span>
                    <span className="badge text-bg-dark"><IoLogoJavascript /> Java Script</span>
                    <span className="badge text-bg-dark"><FaBootstrap /> Bootstrap</span>
                    <span className="badge text-bg-dark"><FaPython /> Python</span>
                    <span className="badge text-bg-dark"><BsFiletypeSql /> SQL</span>
                    <span className="badge text-bg-dark"><SiDjango /> Django</span>
                </div>
            </div>
        </div>

         <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3 className="year-title">2021 - 2023</h3>
                <p className="title">Master of Science in Computer Science</p>
                <p className="title-address">Thanjavur - Tamil Nadu</p>
                <p><span className="bold">Project:</span> Machine Learning Sentiment Text Analysis</p>
                <p className="description"><span className="bold">Project-Description:</span>Developed a web application that analyzes user text input and classifies emotions such as Happy, Normal, or Sad using machine learning techniques. The system stores daily user sentiment data in a database and provides analytical insights through time-based reports such as daily, weekly, and monthly sentiment analysis.</p>
                <div className="Skils-container">
                    <span className="badge text-bg-dark"><FaHtml5 /> HTML</span>
                    <span className="badge text-bg-dark"><IoLogoCss3 /> CSS</span>
                    <span className="badge text-bg-dark"><IoLogoJavascript /> Java Script</span>
                    <span className="badge text-bg-dark"><FaBootstrap /> Bootstrap</span>
                    <span className="badge text-bg-dark"><FaPython /> Python</span>
                    <span className="badge text-bg-dark"><BsFiletypeSql /> SQL</span>
                    <span className="badge text-bg-dark"><SiDjango /> Django</span>
                </div>
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3 className="year-title">2018 - 2021</h3>
                <p className="title">Bachelor of Science in Computer Science</p>
                <p className="title-address">Cuddalore - Tamil Nadu</p>
                <p><span className="bold">Project:</span> Responsive Mobile Showcase Website</p>
                <p className="description"><span className="bold">Project-Description:</span> Developed a responsive website that helps users explore and compare smartphone details to choose the best device for their needs. The platform displays specifications, features, and pricing information in a clean and user-friendly interface.</p>
                <div className="Skils-container">
                    <span className="badge text-bg-dark"><FaHtml5 /> HTML</span>
                    <span className="badge text-bg-dark"><IoLogoCss3 /> CSS</span>
                    <span className="badge text-bg-dark"><IoLogoJavascript /> Java Script</span>
                </div>
            </div>
        </div>     

    </div>
    </>
    
  );
};

export default Timeline;




