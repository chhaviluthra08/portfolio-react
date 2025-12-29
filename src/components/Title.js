import { useState, useEffect } from "react";
import "../styles/Title.css";

export default function Title() {
  const finalName = "Chhavi Luthra";
  const [displayName, setDisplayName] = useState("");

  // Random typing scramble effect
  function randomString(length) {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters[Math.floor(Math.random() * characters.length)];
    }
    return result;
  }

  useEffect(() => {
    let iterations = 0;
    const totalIterations = 20;
    const interval = setInterval(() => {
      let newText = randomString(finalName.length)
        .split("")
        .map((char, i) =>
          iterations > totalIterations * (i / finalName.length)
            ? finalName[i]
            : char
        )
        .join("");
      setDisplayName(newText);
      iterations++;
      if (iterations > totalIterations) {
        clearInterval(interval);
        setDisplayName(finalName);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="Title">
      <div className="intro-line fade-in">Hi, I am</div>
      <div className="Name">
        <h1>{displayName}</h1>
        <div className="name-glow"></div>
      </div>
      <div className="tagline slide-up">
        Turning <span className="funky-overthinking">overthinking</span> into
        functioning code.
      </div>
    </section>
  );
}
