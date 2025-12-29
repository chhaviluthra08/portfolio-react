import {useState, useEffect, useRef} from "react";
import './App.css';
import Home from './Home';
import About from "./AboutMe";
import Projects from './Projects';
import Contact from "./Contact";
import Inspiration from "./Inspiration";

function App() {
  const [activeSection, setActiveSection] = useState("about");

  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const homeRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const sections = [
      { id: "home", ref: homeRef },
      { id: "about", ref: aboutRef },
      { id: "projects", ref: projectsRef },
      { id: "contact", ref: contactRef },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 } // triggers when 50% of section is visible
    );

    sections.forEach(({ ref }) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const[theme, setTheme] = useState("light");
      useEffect(() => {
      document.body.className = "";
      document.body.classList.add(`theme-${theme}`);
    }, [theme]); // runs whenever theme changes
  
    const changeTheme = () => {
      // cycle through the 2 themes
      if (theme === "light") setTheme("dark");
      else setTheme("light");
    };
console.log("activeSection →", activeSection);

  return(

    <div className={`App ${theme}`}>
      <section id="home" ref = {homeRef}> <Home theme={theme} changeTheme={changeTheme} activeSection = {activeSection}/> </section>
      <section id = "masonry"><Inspiration/></section>
      <section id="about" ref = {aboutRef}> <About  activeSection = {activeSection}/> </section>
      <section id="projects" ref = {projectsRef}> <Projects  activeSection = {activeSection}/> </section>
      <section id="contact" ref = {contactRef}> <Contact theme={theme} activeSection = {activeSection}/> </section>
    </div>
  );
}
export default App;
