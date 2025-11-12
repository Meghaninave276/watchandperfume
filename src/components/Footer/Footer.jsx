import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "remixicon/fonts/remixicon.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="text-center text-lg-start text-white"
      style={{
        background: "linear-gradient(135deg, #0b1a2a, #1e2a39ff)",
      }}
    >
      <div className="container p-4">
        <div className="row">
          {/* Brand and Description */}
          <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="fw-bold d-flex align-items-center gap-2">
              <img src="/src/assets/logos.png" height="60" width="60" alt="Logo" />
              Time & Essence
            </h5>
            <p>
              Timeless elegance, premium watches, and enchanting perfumes.
              Experience luxury with every detail.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#Nav" className="text-white text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-white text-decoration-none">About</a></li>
              <li><a href="#watch" className="text-white text-decoration-none">Watches</a></li>
              <li><a href="#perfume" className="text-white text-decoration-none">Perfumes</a></li>
              <li><a href="#contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">Contact</h5>
            <p><i className="ri-mail-line me-2"></i>Time&essence@gmail.com</p>
            <p><i className="ri-phone-line me-2"></i>+91 76984 70422</p>
            <p><i className="ri-map-pin-line me-2"></i>14 Greenroad, London, UK</p>
          </div>

          {/* Social Media */}
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <a href="#" className="text-white me-3 fs-4"><i className="ri-facebook-fill"></i></a>
            <a href="#" className="text-white me-3 fs-4"><i className="ri-instagram-fill"></i></a>
            <a href="#" className="text-white me-3 fs-4"><i className="ri-twitter-fill"></i></a>
            <a href="#" className="text-white fs-4"><i className="ri-youtube-fill"></i></a>
          </div>
        </div>
      </div>

      <div className="text-center p-3" style={{ backgroundColor: "#0b1a2a" }}>
        © {currentYear} Time & Essence | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
