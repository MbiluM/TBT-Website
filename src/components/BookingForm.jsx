import React, { useState } from "react";
import emailjs from "emailjs-com";

const Bookings = () => {
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    location: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_o1ii6wm",     // from EmailJS
        "template_9jw44nw",    // from EmailJS
        formData,
        "7GhiNJhj21MED4oCd"      // from EmailJS
      )
      .then(
        () => alert("Booking request sent! You will get a confirmation email."),
        (error) => console.error(error)
      );
  };

  return (
    <div className="bookings">
      <h2>Book Your Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
        
        <select name="service" onChange={handleChange} required>
          <option value="">Select Service</option>
          <option value="Full Glam - R800">Full Glam - R800</option>
          <option value="Soft Glam - R700">Soft Glam - R700</option>
        </select>

        <select name="location" onChange={handleChange} required>
          <option value="">Select Location</option>
          <option value="Fourways - R200">Fourways - R200</option>
          <option value="Midrand - R350">Midrand - R350</option>
          <option value="Sandton - R300">Sandton - R300</option>
          <option value="Randburg - R300">Randburg - R300</option>
        </select>

        <input type="date" name="date" onChange={handleChange} required />
        <input type="time" name="time" min="06:00" max="17:00" onChange={handleChange} required />

        <button type="submit" className="btn">Pay Deposit & Confirm</button>
      </form>
    </div>
  );
};

export default Bookings;
