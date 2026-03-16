import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import "./index.css";
import { IoCloudyNight } from "react-icons/io5";
import { FaCloudSun } from "react-icons/fa";



function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    let isDark = "";
    let buttonDark = "";
    if (theme === "light") {
        isDark = 'navbar-light';
        buttonDark = 'button-light';
    }else {
        isDark = 'navbar-dark';
        buttonDark = 'button-dark';
    }
  return (
    <div className={`navbar ${isDark}`}>
      <div className="title-part">
        Full Stack Developer
        
      </div>
      <div className="nav-part">
        
        <button onClick={toggleTheme} className={`button-theme ${buttonDark}`}>
           {theme === "light" ? (
              <>
                <IoCloudyNight /> Night
              </>
            ) : (
              <>
                <FaCloudSun /> Day
              </>
            )}
        </button>
      </div>
    </div>
  )
}

export default Navbar