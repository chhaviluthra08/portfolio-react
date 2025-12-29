import {useState, useRef} from "react";
import emailjs from "emailjs-com";
import ReCAPTCHA from 'react-google-recaptcha';
import toast, { Toaster } from 'react-hot-toast';
import airplaneW from "../assets/airplaneW.png";
import airplaneB from "../assets/airplaneB.png";
import linkedin from "../assets/linkedinIcon.png";
import github from "../assets/github.png";

import "../styles/Contact.css";

const RECAPTCHA_SITE_KEY = "6LeytP4rAAAAAGm9IqEYCSNYbeGXBw1CrKJymOI5";
export default function ContactCard({theme}){
  const airplane = () => {
    switch(theme){
      case "light":
        return airplaneB;
      default:
        return airplaneW;
    }
  }
  const recaptchaRef = useRef(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const handleCaptchaChange = (token) => {
    // This function is called when the user successfully completes the CAPTCHA
    setCaptchaToken(token);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!captchaToken) {
      alert('Please complete the reCAPTCHA!');
      return;
    }
    emailjs
      .sendForm(
        "service_vhz72n7",  // from EmailJS
        "template_9eowa8y", // from EmailJS
        e.target,
        "IvTKaGeAZBGdG0Szn",   // from EmailJS
        {recaptchaToken: captchaToken}
      )
      .then(
        (result) => {
          console.log(result.text);
          toast.success('Message sent successfully!');
        },
        (error) => {
          console.log(error.text);
          toast.error('Failed to send message. Please try again!');
        }
      );

    e.target.reset(); // clear the form after sending
    if (recaptchaRef.current) {
        recaptchaRef.current.reset();
        setCaptchaToken(null);
    }
  };

  return (
    <>
    <div className="contact-container">
      <form onSubmit={sendEmail} className="contact-form">
        <h2>Contact Me<img src = {airplane()} alt="paper airplane"className="heading-icon"/></h2> 
        <label>Full Name</label>
        <input type="text" name="name" placeholder="Enter your name" required />

        <label>Email</label>
        <input type="email" name="email" placeholder="Enter your email" required />

        <label>Message</label>
        <textarea name="message" rows="5" placeholder="Your message..." required></textarea>
        <div style={{ margin: '20px 0' }}>
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={RECAPTCHA_SITE_KEY}
          onChange={handleCaptchaChange}
        />
      </div>
        <button type="submit"
        disabled={!captchaToken}>Send Message</button>
      </form>

    </div>
    <Toaster position = "bottom-center" reverseOrder={false}/>
    <div className = "end-footer">
        <p>View on <a href = "https://github.com/chhaviluthra08/portfolio-react" target = "blank">Github</a></p>
    </div>
    <div className = "contact-links">
      <a href = "https://www.linkedin.com/in/chhavi-luthra-51b839322/" target = "_blank" rel="noreferrer"><img src = {linkedin} alt = "linkedin"></img></a>
      <a href = "https://github.com/chhaviluthra08" target = "_blank" rel = "noreferrer"><img className  = "github-image" src = {github} alt = "github"></img></a>
    </div>
    </>
  );
}