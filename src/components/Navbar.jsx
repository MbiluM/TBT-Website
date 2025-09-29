import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import TBTLogo from "../assets/TBT-Logo.PNG";

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={TBTLogo} alt="TransformedbyT Logo" className="logo" />
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/bookings">Bookings</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li> {/* Ensure this points to /contact */}
        <li><Link to="/faqs">FAQs</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
