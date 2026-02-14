import React, { useState } from "react";
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

// Image from public folder
const contactImg = "/images/pp.avif";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${name}. Your message has been sent!`);
    setName("");
    setEmail("");
    setMessage("");
  };

  const iconStyle = { color: "#f4b400", marginRight: "10px" };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <div
        className="hero"
        style={{
          backgroundImage: `url(${contactImg})`,
        }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">We'd love to hear from you!</p>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="product-section contact-section">
        <div className="contact-container">

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="contact-form">
            <h2>Send Us a Message</h2>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="6"
              required
            ></textarea>

            <button type="submit" className="hero-btn">
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="contact-info-section">
            <h2>Contact Information</h2>

            <p><FaMapMarkerAlt style={iconStyle} /> Moutra, Sialkot 51310, Pakistan</p>
            <p><FaPhoneAlt style={iconStyle} /> +92 349 7229438</p>
            <p><FaEnvelope style={iconStyle} /> onaxisco@gmail.com</p>

            <div className="social-icons">
            <a href="mailto:onaxisco@gmail.com">
              <FaEnvelope /> 
            </a>

              <a 
                href="https://wa.me/923497229438"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>

              <a href="https://www.instagram.com/onaxis_gymwear/">
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;
