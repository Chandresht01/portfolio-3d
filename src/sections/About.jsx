import "../styles/about.css";
function About() {
  return (
    <section id="about" className="about">

      <h2 className="section-title">
        About Me
      </h2>

      <div className="about-grid">

        <div className="about-card">
          <h3>🎓 Education</h3>
          <p>BCA Student</p>
        </div>

        <div className="about-card">
          <h3>💻 Experience</h3>
          <p>Frontend Developer (Learning)</p>
        </div>

        <div className="about-card">
          <h3>📍 Location</h3>
          <p>Mumbai, India</p>
        </div>

        <div className="about-card">
          <h3>🚀 Goal</h3>
          <p>Become a Full Stack Developer & Freelancer</p>
        </div>

      </div>

    </section>
  );
}

export default About;