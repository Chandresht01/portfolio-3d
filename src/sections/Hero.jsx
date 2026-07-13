import { motion } from "framer-motion";
import "../styles/hero.css";
import { MdEmail } from "react-icons/md";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
} from "react-icons/fa";


import { TypeAnimation } from "react-type-animation";
function Hero({ name, profession, description }) {
  return (
    <motion.section
  id="home"
  className="hero"
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>

      <div className="hero-left">

        <p className="greeting">
          👋 Hello, I'm
        </p>

        <h1 className="hero-title">
         {name}
        </h1>

        <TypeAnimation
  sequence={[
    "Full Stack Developer",1500,
    "React Developer",1500,
    "Software Engineer",1500,
    "Freelancer",1500,
  ]}
  wrapper="span"
  speed={70}
  repeat={Infinity}
  className="typing"
/>


        <p className="description">
         {description}
       </p>

        <div className="hero-buttons">

         <a
  href="https://wa.me/919594297854?text=Hi%20Chandresh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
  target="_blank"
  rel="noreferrer"
  className="hire-btn"
>
  Hire Me
</a>

          <a
  href="/Chandresh_Tiwari_Resume.pdf"
  download
  className="cv-btn"
>
  Download CV
</a>

        </div>

<div className="social-icons">

  <a href="https://github.com/">
    <FaGithub />
  </a>

  <a href="https://linkedin.com/">
    <FaLinkedin />
  </a>

  <a href="https://instagram.com/">
    <FaInstagram />
  </a>

  <a href="https://wa.me/919594297854">
    <FaWhatsapp />
  </a>

  <a href="mailto:tiwarichandresh47@gmail.com">
    <MdEmail />
  </a>

</div>


      </div>

      <div className="hero-right">

        <div className="profile-box">

         <img
           src="/profile.png"
           alt="Profile"
           className="profile-img"
        />
  {/* Floating Icons Start */}

  <div className="floating html">
    <FaHtml5 />
  </div>

  <div className="floating css">
    <FaCss3Alt />
  </div>

  <div className="floating js">
    <FaJsSquare />
  </div>

  <div className="floating react">
    <FaReact />
  </div>

  {/* Floating Icons End */}

        <div className="status-card">
         <p>🟢 Available for Freelance</p>
       </div>

</div>

      </div>

  </motion.section>
  );
}

export default Hero;