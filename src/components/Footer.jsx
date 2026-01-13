import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaHeart, FaHome, FaInfoCircle, FaConciergeBell, FaClipboardCheck } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <img 
              src="/Details/Copy of Logo.png" 
              alt="BeeZee Cares Logo" 
              className="footer-logo-img"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className="footer-logo-text" style={{ display: 'none' }}>
              <FaHeart className="footer-logo-icon" />
              <h3>BeeZee Cares Inc</h3>
            </div>
          </div>
          <p>BeeZee Cares Inc. provides services in accordance with approved Individualized Service Plans (ISPs) and applicable Maryland Autism Waiver regulations.</p>
        </div>

        <div className="footer-section">
          <h4>
            <FaConciergeBell className="section-icon" />
            Quick Links
          </h4>
          <ul>
            <li>
              <FaHome className="link-icon" />
              <Link to="/">Home</Link>
            </li>
            <li>
              <FaInfoCircle className="link-icon" />
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <FaConciergeBell className="link-icon" />
              <Link to="/services">Services</Link>
            </li>
            <li>
              <FaClipboardCheck className="link-icon" />
              <Link to="/eligibility">Eligibility</Link>
            </li>
            <li>
              <FaEnvelope className="link-icon" />
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>
            <FaPhone className="section-icon" />
            Contact Information
          </h4>
          <ul className="contact-info">
            <li>
              <div className="contact-icon-wrapper">
                <FaPhone />
              </div>
              <span>443-630-1593</span>
            </li>
            <li>
              <div className="contact-icon-wrapper">
                <FaEnvelope />
              </div>
              <span>info@beezeecares.org</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BeeZee Cares Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
