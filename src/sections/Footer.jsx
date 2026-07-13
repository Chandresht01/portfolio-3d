import "../styles/footer.css";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2>Chandresh Tiwari</h2>

      <p>
       Full Stack Developer | React Developer | Freelancer
      </p>

      <div className="footer-icons">

        <a href="https://github.com/Chandresht01" target="_blank" rel="noreferrer">
        <FaGithub />
        </a>

        <a href="https://linkedin.com/in/chandresh-tiwari-842935389" target="_blank" rel="noreferrer">
         <FaLinkedin />
      </a>

       <a href="https://instagram.com/itschandreshtiwari_" target="_blank" rel="noreferrer">
         <FaInstagram />
      </a>

      </div>

      <p className="copyright">
        © 2026 Chandresh Tiwari. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;