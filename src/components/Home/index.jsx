import Navbar from "../Navbar"
import Timeline from "../Timeline";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiTwirlyFlower } from "react-icons/gi";
import profile from "../../assets/profile.jpeg"
import html from "../../assets/html.png"
import css from "../../assets/css.png"
import js from "../../assets/js.png"
import bootstrap from "../../assets/bootstrap.png"
import sql from "../../assets/sql.png"
import python from "../../assets/python.png"
import django from "../../assets/django.png"
import react from "../../assets/react.svg"
import express from "../../assets/express.png"
import node from "../../assets/node.webp"
import mongo from "../../assets/mongo.png"
import Project from "../Projects"
import Footer  from "../Footer";
import "./index.css"

function Home() {
  const items = [{title: '2018'}, {title: '2019'}]
  const images = [
    html,css,js,bootstrap,sql, python, django,react, express,node, mongo
  ];
  const { theme } = useContext(ThemeContext);
    let nameofDev = "";
    let nameofcolor = "";
    let contentofcolor = "";
    let spandark =  "";
    let downloadbtn = ""
    let spanfordl=""
    let aboutmyself = ""
    if (theme === "light") {
        nameofDev = 'title-container-light';
        nameofcolor = 'name-light';
        contentofcolor="content-p-light"
        spandark = 'content-span-light';
        downloadbtn = "download-cv-btn-light"
        spanfordl="spanfor-light"
    }else {
        nameofDev = 'title-container-dark';
        nameofcolor = 'name-dark';
        contentofcolor="content-p-dark"
        spandark = 'content-span-dark'; 
        downloadbtn="download-cv-btn-dark"
        spanfordl="spanfor-dark"
        aboutmyself ="aboutmyself-dark"
    }

    const getWish = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning";
    } 
    else if (hour < 18) {
      return "Good Afternoon";
    } 
    else {
      return "Good Evening";
    }
  };

  const wishes = getWish();
  return (
    <div className="main">
      <Navbar />
      <div className="hero-main">
        <div className={`${nameofDev} title-container`}> 
          <span className={`${nameofDev} title-badge`}>&lt; / &gt; Coder</span>
          <h1 className={`${nameofcolor}`}>ABISHEK </h1>
        </div>
        <div className="hero-content">
          <p className={`hero-p-content-1 ${contentofcolor}`}>Certified <span className={spandark}>Full-Stack Web Developer</span> specializing in building modern and scalable web applications using React, Node.js, Django, and MongoDB.</p>
          <br />
          <p className={`hero-p-content-2 ${contentofcolor}`}>I design and develop responsive, user-friendly websites and web applications with a focus on performance, clean architecture, and great user experience. I enjoy solving real-world problems through technology and continuously learning new tools to improve my development skills.</p>
        </div>
        <div>
          <button className={`download-cv-button mt-3 ${downloadbtn}`}>Download CV <FaCloudDownloadAlt size={20} /></button>
        </div>
      </div>
      <div className="quote-divider">
        <div className="line"></div>
        <GiTwirlyFlower />
        <div className="line"></div>
      </div>
      <div className="about" id="about">
        <div className="about-head">
          <h1 className="Head">About</h1>
        </div>
        <div className="profilie-container">
            <img src={profile} alt='Abi' className="profile-pic" />
          </div>
        <div className={`about-outlook ${aboutmyself}`}>
          <div className={`about-my-self`}>
            <span className={`${spanfordl}`}>hi, {wishes}</span>
            <p className="para-about">I am a passionate Full-Stack Web Developer specializing in building modern and scalable web applications. I have strong experience in web technologies such as HTML, CSS, JavaScript, React.js, Node.js, Django, and MongoDB.
              <br />
              <br />
                I enjoy developing responsive and user-friendly websites while focusing on clean code, performance, and good user experience. I have built several full-stack projects, including web applications with REST APIs, database integration, and modern front-end interfaces.
              <br />
              <br />
                I am continuously learning new technologies and improving my development skills. I am eager to contribute my technical knowledge and problem-solving abilities in a dynamic professional environment.
            </p>
          </div>
        </div>
      </div>

      <div className="skils-container" id="skills">
        <h1 className="Head">Skills</h1>
        <div className="marquee">
          <div className="track">
            {[...images, ...images].map((img, i) => (
              <img key={i} src={img} className="skill-img" />
            ))}
          </div>
        </div>
      </div>

   
    <div className="chrono-wrapper" id="experience">
      <div className="chrono-container">
        <Timeline />
      </div>
    </div>


    <div className="project-collections-container" id="projects">
        <Project/>
    </div>

    <div className="fooder-container">
      <Footer/>
    </div>

  </div>
  )
}

export default Home

