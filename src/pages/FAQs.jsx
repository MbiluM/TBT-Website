import React from "react";
import "./FAQs.css";

const FAQs = () => {
  return (
    <div className="faqs">
      <h2>FAQs</h2>
      <ul>
        <li><strong>How do I prepare for my appointment?</strong> Please arrive with a clean, moisturized face.</li>
        <li><strong>What is the cancellation policy?</strong> Deposits are non-refundable if cancelled less than 24h before.</li>
        <li><strong>Do you travel for bookings?</strong> Yes, travel fees apply depending on location.</li>
      </ul>
    </div>
  );
};

export default FAQs;