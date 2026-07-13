import { FaBars } from "react-icons/fa";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        CT
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a
  href="https://wa.me/919594297854?text=Hi%20Chandresh,%20I%20want%20to%20hire%20you."
  target="_blank"
  rel="noreferrer"
  className="hire-btn"
>
  Hire Me
</a>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <FaBars />
      </button>
    </nav>
  );
}

export default Navbar;