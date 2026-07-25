import { Link } from 'react-router-dom'
import { IoCallOutline, IoGlobeOutline, IoMailOutline } from 'react-icons/io5'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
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
              }}
            />
          </div>
          <p className="footer-tagline">
            BeeZee Cares Inc.
          </p>
          <p>
            Supporting independence, strengthening families, and building inclusive communities.
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact Information</h4>
          <ul className="contact-info">
            <li>
              <IoCallOutline className="footer-contact-icon" />
              <span>(443) 630-1593</span>
            </li>
            <li>
              <IoMailOutline className="footer-contact-icon" />
              <span>hello@beezeecares.com</span>
            </li>
            <li>
              <IoGlobeOutline className="footer-contact-icon" />
              <span>www.beezeecares.com</span>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Programs</Link></li>
            <li><Link to="/services">BeeZee Sensory Gym</Link></li>
            <li><Link to="/eligibility">Get Involved</Link></li>
            <li><Link to="/eligibility">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a 
              href="https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a 
              href="https://www.instagram.com/beezeecares" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-policies">Privacy Notice | Accessibility | Nondiscrimination | Terms of Use</p>
        <p>&copy; 2026 BeeZee Cares Inc. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
