import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(
        "service_o1ii6wm", // Replace with your EmailJS service ID
        "template_477k2id", // Replace with your EmailJS template ID
        formData,
        "7GhiNJhj21MED4oCd" // Replace with your EmailJS user ID
      )
      .then(
        () => alert("✅ Message sent!"),
        (error) => console.error(error)
      );
  };

  return (
    <div className="contact">
      <div className="contact-card">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Fill out the form below and we’ll get back to you shortly.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
