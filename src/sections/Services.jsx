import { FaCode, FaLaptopCode, FaMobileAlt } from "react-icons/fa";
import "../styles/services.css";
function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: "Website Development",
      desc: "Modern and responsive websites using React.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Frontend Development",
      desc: "Beautiful UI with HTML, CSS, JavaScript and React.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      desc: "Mobile, tablet and desktop friendly websites.",
    },
  ];

  return (
    <section id="services" className="services">
      <h2 className="section-title">My Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;