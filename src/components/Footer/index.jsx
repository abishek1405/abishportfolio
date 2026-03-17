import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa";
import './index.css'
import { IoMdRocket } from "react-icons/io";
import profile from "../../assets/profile.jpeg"

const Footer = () => {
  return (
    <footer className="footer-section">
        <div className="text-center mb-4">
            <a href="#top" className="btn btn-secondary go-top">
                Go to Top <IoMdRocket className="rocket-anim"/>
            </a>
        </div>
        <div className="row align-items-center">
          <div className="col-md-4 text-center text-md-start mb-3">
            <div className="profile-box">
              <img
                src={profile}
                alt="profile"
                className="profile-img"
              />
              <div>
                <h6 className="mb-0">ABISHEK</h6>
                <small className="text-gray">abishekabi.m.sc@gmail.com</small>
              </div>
            </div>
            <div className="social-icons mt-3">
              <a className="me-4" href="mailto:abishekabi.m.sc@gmail.com"><FaEnvelope size={25}/></a>
                <a className="me-4" href="https://github.com/abishek1405?tab=repositories" target="_blank" rel="noopener noreferrer">
                <FaGithub size={25}/>
                </a>
                <a className="me-4" href="https://www.linkedin.com/in/abishek-abi-41b9bb246" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={25}/>
                </a>
                <a className="me-4" href="https://www.instagram.com/py.coder01/" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={25}/>
                </a>
                <a className="me-4" href="https://wa.me/916374762751" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={25}/>
                </a>
                <a href="tel:6374762751">
                <FaPhone size={25}/>
                </a>
            </div>
          </div>
          <div className="col-md-8 text-center text-md-end nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="text-center copyright">
          Copyright © 2024 by Abishek
        </div>

    </footer>
  );
};

export default Footer;