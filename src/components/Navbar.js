import darkIcon from '../assets/dark.png';
import lightIcon from '../assets/white.png';
// import funkyIcon from '../assets/color.png';

export default function Navbar({theme, changeTheme, activeSection}){
  // show next theme icon
  const getIcon = () => {
    if (theme === "light") return darkIcon; 
    return lightIcon;
  };
    return(<>
    <div className = "Navbar">
      <ul className="nav-items">
        <li><a href="#home" className={activeSection === "home" ? "active" : ""}>Home</a></li>
        <li><a href="#about"className={activeSection === "about" ? "active" : ""}>About Me</a></li>
        <li><a href="#projects" className={activeSection === "projects" ? "active" : ""}>Projects</a></li>
        <li><a href="#contact" className={activeSection === "contact" ? "active" : ""}>Contact</a></li>
      </ul>

     <div className = "Themes" onClick={changeTheme} style={{ cursor: "pointer" }}>
      <img
        src={getIcon()}
        alt={theme}
      />
    </div></div>
    </>);
}
