import React from "react";
import "./Footer.css";
import { FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <small>© {new Date().getFullYear()} TransformedbyT</small>
      <div className="socials">
        <a 
          href="https://www.instagram.com/transformed_by_t" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Visit our Instagram"
        >
          <FaInstagram /> Instagram
        </a>
        <a 
          href="https://www.tiktok.com/@transformedbyt" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Visit our TikTok"
        >
          <FaTiktok /> TikTok
        </a>
      </div>
    </footer>
  );
};

export default Footer;
