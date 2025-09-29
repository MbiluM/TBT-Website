import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Bookings.css";

const Bookings = () => {
  const [formData, setFormData] = useState({
    appointments: [
      { service: "", time: "" }, // Each appointment has its own service and time
    ],
    location: "",
    date: "",
    totalPrice: 0,
  });

  const [showVideo, setShowVideo] = useState({}); // State to track which videos are minimized

  const servicePrices = {
    "Full Glam - R800": 800,
    "Soft Glam - R700": 700,
  };

  const locationPrices = {
    "Fourways - R200": 200,
    "Midrand - R350": 350,
    "Sandton - R300": 300,
    "Rosebank - R350": 350,
    "Randburg - R300": 300,
  };

  // Descriptions now include a video embed URL
  const serviceDescriptions = {
    "Full Glam - R800": {
      text: `Full Glam: Dramatic smokey eyes with bold eyeliner and glitter, thick false lashes, sculpted brows, full coverage foundation with sharp contouring and highlighting, and bold lips in deep red or burgundy. Perfect for high-impact events and photoshoots.`,
      video: "src/assets/FullGlam.mp4" // replace with your actual video URL
    },
    "Soft Glam - R700": {
      text: `Soft Glam: Neutral eyeshadow in soft browns and warm pinks, subtle eyeliner, natural-looking lashes, softly defined brows, medium coverage foundation with light contouring and natural highlight, and soft nude or pink lips. Elegant, polished, and natural-looking for everyday wear.`,
      video: "src/assets/SoftGlam.mp4" // replace with your actual video URL
    }
  };

  const handleAppointmentChange = (index, field, value) => {
    const updatedAppointments = [...formData.appointments];
    updatedAppointments[index][field] = value;

    // Update total price
    const serviceCost = updatedAppointments.reduce((total, appointment) => {
      return total + (servicePrices[appointment.service] || 0);
    }, 0);
    const locationCost = locationPrices[formData.location] || 0;

    setFormData({
      ...formData,
      appointments: updatedAppointments,
      totalPrice: (serviceCost + locationCost) * updatedAppointments.length,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const addAppointment = () => {
    setFormData({
      ...formData,
      appointments: [...formData.appointments, { service: "", time: "" }],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_o1ii6wm",
        "template_9jw44nw",
        formData,
        "7GhiNJhj21MED4oCd"
      )
      .then(
        () =>
          alert(
            `Booking request sent! You will get a confirmation email.\nTotal Price: R${formData.totalPrice}`
          ),
        (error) => console.error(error)
      );
  };

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const toggleVideo = (service) => {
    setShowVideo((prev) => ({
      ...prev,
      [service]: !prev[service], // Toggle the visibility of the video for the selected service
    }));
  };

  return (
    <div className="bookings">
      <h2>Book Your Appointment</h2>
      <form onSubmit={handleSubmit}>
        <select name="location" onChange={handleChange} required>
          <option value="">Select Location</option>
          <option value="Fourways - R200">Fourways - R200</option>
          <option value="Midrand - R350">Midrand - R350</option>
          <option value="Sandton - R300">Sandton - R300</option>
          <option value="Rosebank - R350">Rosebank - R350</option>
          <option value="Randburg - R300">Randburg - R300</option>
        </select>

        <input
          type="date"
          name="date"
          min={getTodayDate()}
          onChange={handleChange}
          required
        />
        <p>Selected Date: {formData.date}</p>

        {formData.appointments.map((appointment, index) => (
          <div key={index} className="appointment">
            <h3>Appointment {index + 1}</h3>
            <select
              value={appointment.service}
              onChange={(e) =>
                handleAppointmentChange(index, "service", e.target.value)
              }
              required
            >
              <option value="">Select Service</option>
              <option value="Full Glam - R800">Full Glam - R800</option>
              <option value="Soft Glam - R700">Soft Glam - R700</option>
            </select>

            {/* Show service description dynamically with video */}
            {appointment.service && (
              <div className="service-description">
                <p>{serviceDescriptions[appointment.service].text}</p>
                <button onClick={() => toggleVideo(appointment.service)}>
                  {showVideo[appointment.service] ? "Minimize Video" : "Show Video"}
                </button>
                {showVideo[appointment.service] && (
                  <video
                    src={serviceDescriptions[appointment.service].video}
                    controls
                    width="400"
                    className="description-video"
                  />
                )}
              </div>
            )}

            <select
              value={appointment.time}
              onChange={(e) =>
                handleAppointmentChange(index, "time", e.target.value)
              }
              required
            >
              <option value="">Select Time</option>
              <option value="05:00">05:00</option>
              <option value="06:00">06:00</option>
              <option value="07:00">07:00</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
              <option value="17:00">17:00</option>
            </select>
          </div>
        ))}

        <button type="button" onClick={addAppointment}>
          Add Another Appointment
        </button>

        <p>Total Price: R{formData.totalPrice}</p>

        <button type="submit" className="btn">
          Continue
        </button>
      </form>
    </div>
  );
};

export default Bookings;
