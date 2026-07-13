import "../styles/contact.css";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  FaWhatsapp,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

function Contact() {
    const [form, setForm] = useState({
  from_name: "",
  from_email: "",
  message: "",
});
const formRef = useRef();
const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};
const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_ucx6lkw",
      "template_qag3l75",
      formRef.current,
      "Fr4PChNvc5pDnWlVC"
    )
    .then(
      () => {
        alert("Message Sent Successfully!");

        setForm({
  from_name: "",
  from_email: "",
  message: "",
});
      },
      (error) => {
        alert("Failed to send message.");
        console.log(error);
      }
    );
}; 
  return (
   <section id="contact" className="contact">

      <h2 className="section-title">
        Let's Work Together
      </h2>

      <div className="contact-container">

        <div className="contact-info">

          <a href="mailto:tiwarichandresh47@gmail.com">
            <MdEmail />
            Mail Me
          </a>

          <a href="https://wa.me/919594297854">
            <FaWhatsapp />
            WhatsApp
          </a>

          <a href="https://instagram.com/itschandreshtiwari_">
            <FaInstagram />
            Instagram
          </a>

          <a href="https://github.com/">
            <FaGithub />
            GitHub
          </a>

          <a href="https://linkedin">
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

        <form
  ref={formRef}
  onSubmit={sendEmail}
  className="contact-form"
>

          <input
  type="text"
  name="from_name"
  placeholder="Your Name"
  value={form.from_name}
  onChange={handleChange}
/>

          <input
  type="email"
  name="from_email"
  placeholder="Your Email"
  value={form.from_email}
  onChange={handleChange}
/>

          <textarea
  name="message"
  rows="6"
  placeholder="Write your message..."
  value={form.message}
  onChange={handleChange}
/>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;