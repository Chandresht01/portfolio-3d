import "./App.css";
import ScrollTop from "./components/ScrollTop";
import { useState } from "react";
import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Counter from "./components/Counter";
function App() {
  const [darkMode, setDarkMode] = useState(true);
  return (
  <div className={darkMode ? "dark-theme" : "light-theme"}>
      <Navbar />

      <Hero
        name="Chandresh Tiwari"
        profession="Full Stack Developer"
        description="I build modern, responsive, and user-friendly web applications with a strong focus on performance, clean code, and exceptional user experience. Passionate about creating digital solutions that make a lasting impact."
      />

      <About />

      <Skills />

      <Projects />

      <Services />

      <Contact />

      <Footer />

     <ScrollTop />

      </div>
  );
}

export default App;