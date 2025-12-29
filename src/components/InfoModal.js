import "../styles/InfoModal.css";
import { FiX } from "react-icons/fi";
import { useState } from "react";
export default function InfoModal({ type, onClose }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState([]);
  const handleCommand = (e) => {
    e.preventDefault();

    let command = input.trim();
    let newOutput = [];

    if (command === 'print("Tech Stack")') {
  newOutput = [
    "> print(\"Tools\")","",
    "Frontend: React.js, HTML, CSS, JavaScript, Tailwind",
    "Backend: Node.js, Express",
    "Databases: SQLite, MongoDB, Postgres",
    "Tools: Git, VSCode, Figma, Postman",  ];
}
 else if (command === 'help') {
      newOutput = [
        "> help","",
        'Try running print("Tech Stack") or print("Languages")'
      ];
    } else if (command === 'print("Languages")') {
      newOutput = [
        "> print(\"Languages\")",
        "JavaScript, Python, Java, C++",
      ];
    } else if (command === 'clear') {
      setOutput([]);
      setInput("");
      return;
    } else {
      newOutput = [
        `> ${command}`,
        "Command not found. Try help.",
      ];
    }

    setOutput([...output, ...newOutput]);
    setInput("");
  };
  let content;

  if (type === "education") {
    content = (
      <>
        <h2>Education</h2>
        <div className="timeline">
          <div className="entry">
            <h4>B.Tech in Computer Science</h4>
            <p>Gurugram University</p>
            <p>Dronacharya College of Engineering, Gurugram</p>
            <p>2023 – 2027</p>
          </div>
          <div className="entry">
            <h4>Senior Secondary (Class XII)</h4>
            <p>Central Board of Secondary Education</p>
            <p>Adarsh Public School</p>
            <p>2020 – 2022</p>
          </div>
          <div className="entry">
            <h4>High School (Class X)</h4>
            <p>Central Board of Secondary Education</p>
            <p>Adarsh Public School</p>
            <p>Completed: 2020</p>
          </div>
        </div>
      </>
    );
  }
  if(type==="tech-stack"){
    content = (
        <div className="console">
              <div className="console-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="console-body">
                {output.map((line, idx) => (
                  <p key={idx} className="console-line">{line}</p>
                ))}
              </div>
              <form onSubmit={handleCommand} className="console-input">
                <span>&gt;&nbsp;</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Try print("Languages") or help'
                  autoFocus
                />
              </form>
        </div>
    );
  }
  if(type === "experience"){
    content = (
        <>
        <h2>Experience</h2>
        <div className="timeline">
          <div className="entry">
            <h4>Intern</h4>
            <p>Delhi Metro Rail Corporation</p>
            <p>June - July 2025</p>
          </div>
          <div className="entry">
            <h4>Open-Source Contributor</h4>
            <p>GSSOC'25</p>
            <p>July - September 2025</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <FiX/>
        </button>
        <div className="modal-content" >{content}</div>
      </div>
    </div>
  );
}
