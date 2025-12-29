import { useState } from "react";
import InfoModal from "../src/components/InfoModal.js";
import "./styles/AboutMe.css";
import HowIBuild from "./components/HowIBuild.js";
export default function AboutMe() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (type) => setActiveModal(type);
  const closeModal = () => setActiveModal(null);

  return (
    <section className="about-me-section">
      <div className="about-me-container">
        <div className="about-me-text">
          <p className="intro-line">
            I love <span>funky designs</span>, open-source contributions, and reading blogs.
          </p>
          <h2 className="headline">
            Developing, <span>building</span> and <span>exploring</span>
          </h2>
          <p className="subtitle">
            I blend creativity with logic to design products that feel natural, not mechanical.
          </p>
        </div>

        <div className="about-me-cards">
          <button
            className={`about-card ${activeModal === "education" ? "active" : ""}`}
            onClick={() => openModal("education")}
          >
            🎓 Education
          </button>
          <button
            className={`about-card ${activeModal === "tech-stack" ? "active" : ""}`}
            onClick={() => openModal("tech-stack")}
          >
            🧠 Tech Stack
          </button>
          <button
            className={`about-card ${activeModal === "experience" ? "active" : ""}`}
            onClick={() => openModal("experience")}
          >
            💼 Experience
          </button>
        </div>
      </div>

      {activeModal && <InfoModal type={activeModal} onClose={closeModal} />}
      <HowIBuild></HowIBuild>
    </section>
  );
}
