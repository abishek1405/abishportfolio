import ecom from "../../assets/ecom.png"
import plant from "../../assets/plant.png"
import aiproduct from "../../assets/ai product.png"
import spotify from "../../assets/spotify.png"
import appsearch from "../../assets/appsearch.png"
import chart from "../../assets/chats.png"
import game from "../../assets/game.png"
import headandtail from "../../assets/headandtial.png"
import job from "../../assets/job.png"
import lineargradient from "../../assets/lineargradient.png"
import showandhide from "../../assets/showandhide.png"
import timeline from "../../assets/timeline.png"
import createtask from "../../assets/createtask.png"
import travelbook from "../../assets/travelbook.png"
import {useState} from "react"
import { SiRolldown, SiSqlite } from "react-icons/si";
import { GiUpgrade } from "react-icons/gi";
import { FaCss3, FaHtml5 } from "react-icons/fa6";
import { IoLogoCss3 } from "react-icons/io5";
import { IoLogoJavascript } from "react-icons/io5";
import { FaBootstrap } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaBrain } from "react-icons/fa";

import { BsFiletypeSql, BsJavascript } from "react-icons/bs";
import { SiDjango } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import './index.css'


const Project = ()=>{
    const [showAll, setShowAll] = useState(false)
    return(
        <>
        <h1 className="Head mb-0">Projects</h1>
        <p className="m-0">(Click a card to open the project)</p>
        <div className='container mt-5'>
            <div className="row fade-in justify-content-evenly">
                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://msc-abi-ecom-client-react6374.vercel.app" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={ecom} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>E-Commerce Appl</p>
                            <p className="mt-0 text-center"><FaHtml5/> <FaCss3/> <BsJavascript/>  <FaReact/> <FaNodeJs/> <SiExpress/> <SiMongodb/> </p>
                            <p className="card-text">
                                Built a responsive online shopping application using React, Node.js, and MongoDB.
                                Provides product search, rating based filtering, and price sorting options.
                                Users can manage cart items and complete purchases through Razorpay payment gateway.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://medicineplantclient.vercel.app/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={plant} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>AI-Powered Medicinal Plant Search</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/>  <FaReact/> <FaNodeJs/> <SiExpress/> <SiMongodb/> <FaBrain /></p>
                            <p className="card-text">
                                Built an interactive medicinal plant showcase with smart search features.
                                An integrated LLM assistant analyzes user health queries to suggest plants.
                                If no suitable plants exist in the database, the system displays a clear message.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>
                
                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://discvrai-product-discovery-ai.vercel.app/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={aiproduct} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Product Search with (LLM open Ai)</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/>  <FaReact/> <FaNodeJs/> <SiExpress/> <FaBrain /></p>
                            <p className="card-text">
                                A smart product search application for discovering electronic devices.
                                Users can search phones, laptops, tablets, and headphones using AI assistance.
                                Integrated OpenAI LLM API to provide intelligent product search results.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://spotifymini-rho.vercel.app/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={spotify} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Spotify Clone</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/>  <FaReact/> <FaNodeJs/> <SiExpress/> <SiMongodb/> </p>
                            <p className="card-text">
                                A Spotify-inspired music streaming web application built using the MERN stack.
                                Users can browse and play a collection of 21 songs through the music player.
                                Song files are served through Express while metadata is managed in the backend.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>
                
                            
                {showAll && (
                <>
                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://manthra-cabs.com/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={travelbook} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Online Travel Reservation</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaBootstrap/> <FaPython/> <SiDjango/> <SiSqlite/> </p>
                            <p className="card-text">
                                Developed a travel booking web application for a client project.
                                Integrated place search API and Twilio SMS API for booking notifications.
                                Built using HTML, CSS, JavaScript, Bootstrap, and Django framework.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi37.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={job} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Online Job Finder</p>
                            <p className="mt-0 text-center"><FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                Built a job search application for browsing available job listings.
                                Provides relevant job suggestions to help users find suitable roles.
                                Implemented with React, Node.js, Express, and MongoDB technologies.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi26.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={game} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Image Guessing Game</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                Built a fun image matching game using React and state management.
                                The game randomly displays a category and users select the correct image.
                                Correct selections increase the score while incorrect answers end the game.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi42.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={createtask} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Task Management Application</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                A task management web application for adding and organizing daily tasks.
                                Users can categorize tasks and filter them based on selected categories.
                                Built using React with state management for dynamic updates.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi19.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={appsearch} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Category-Based App Search</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                 A web application designed to search and explore different mobile apps.
                                Apps are organized into categories such as social, games, food, and news.
                                Built using React with state management and category-based filtering.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>


                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi38.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={showandhide} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Show/Hide Layout Controller</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                               Developed a React application that allows users to control the visibility of layout sections using checkboxes. Users can show or hide the top content, left sidebar, and right sidebar dynamically through state management.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>


                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi41.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={lineargradient} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Linear Gradient Generator Tool</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                A web tool that generates linear gradient backgrounds using two colors.
                                Users select colors through input fields and generate the gradient.
                                Built using React with state management for dynamic color updates.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi33.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={timeline} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Interactive Timeline Viewer</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                An interactive timeline application for displaying events in chronological order.
                                Users can explore timeline items through a visually structured interface.
                                Built using React and the React Chrono library for timeline visualization.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi32.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={chart} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>React Data Analytics Dashboard</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                A web application for visualizing data using interactive charts.
                                Displays information through different chart types for better insights.
                                Built using React and the Recharts library for dynamic data visualization.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-3 mt-3 fade-in">
                    <a href="https://abishekabi20.ccbp.tech/" className="project-link" target="_blank" rel="noopener noreferrer">                    
                    <div className="card">
                        <img src={headandtail} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className='text-center mb-0'>Coin Toss Statistics Tracker</p>
                            <p className="mt-0 text-center"> <FaHtml5/> <FaCss3/> <BsJavascript/> <FaReact/></p>
                            <p className="card-text">
                                A simple coin toss simulation that tracks heads and tails results.
                                Displays the total number of trials along with head and tail counts.
                                Built using React with state management for dynamic updates.
                            </p>
                        </div>
                    </div>
                    </a>
                </div>
                </>
                )}
                <div className="text-center mt-4 mb-4">
                    <button
                        className="show-more-less"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? <>Show Less <GiUpgrade /></> : <> See More <SiRolldown /></> } 
                    </button>
                </div>

                <div class="alert alert-warning alert-content" role="alert">
               Heads up! The projects displayed here were completed during my development course. In addition to these, I have worked on 20+ Django projects and 15+ college academic projects as a freelancer for students. Due to space limitations, not all projects are listed here. You can explore my full collection of work on my GitHub profile:
                <a className="" href="https://github.com/abishek1405?tab=repositories">GitHub</a>
                </div>

            </div>
        </div>
        
        </>
    )
}

export default Project