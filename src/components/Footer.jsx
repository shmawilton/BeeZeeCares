import { Link } from 'react-router-dom'
import { IoCallOutline, IoChevronForward, IoGlobeOutline, IoLocationOutline, IoMailOutline } from 'react-icons/io5'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <img
              src="/Details/Copy of Logo.png"
              alt="BeeZee Cares Logo"
              className="footer-logo-img"
              loading="lazy"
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
          <p className="service-area">
            <IoLocationOutline className="footer-contact-icon" aria-hidden="true" />
            <span>Serving Maryland communities — contact us for specific service areas.</span>
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact Information</h4>
          <ul className="contact-info" aria-label="Contact details">
            <li>
              <IoCallOutline className="footer-contact-icon" aria-hidden="true" />
              <span>(443) 630-1593</span>
            </li>
            <li>
              <IoMailOutline className="footer-contact-icon" aria-hidden="true" />
              <span>hello@beezeecares.com</span>
            </li>
            <li>
              <IoGlobeOutline className="footer-contact-icon" aria-hidden="true" />
              <span>www.beezeecares.com</span>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links" aria-label="Quick navigation links">
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/about" aria-label="Navigate to about page">About</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/services" aria-label="Navigate to programs page">Programs</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/services" aria-label="Navigate to BeeZee Sensory Gym information">BeeZee Sensory Gym</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/eligibility" aria-label="Navigate to get involved page">Get Involved</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/eligibility" aria-label="Navigate to careers information">Careers</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <Link to="/contact" aria-label="Navigate to contact page">Contact</Link>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <a 
                href="https://enrollstemacademy.youngengineers.org/public/timetable?centerId=695&gradeIds&lessonType=&termId=525&weekday"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Young Engineers STEM Academy"
              >
                Young Engineers STEM Academy
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Explore BeeZee</h4>
          <ul className="footer-links" aria-label="BeeZee ecosystem links">
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <span className="ecosystem-link current-site">BeeZee Cares</span>
              <span className="ecosystem-description">Parent organization</span>
            </li>
            <li className="footer-link-item">
              <IoChevronForward className="footer-link-icon" aria-hidden="true" />
              <a
                href="https://beezeesensory.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit BeeZee Sensory Gym website"
              >
                BeeZee Sensory Gym
              </a>
              <span className="ecosystem-description">A BeeZee Cares initiative</span>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links" aria-label="Social media links">
            <a 
              href="https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link facebook"
              aria-label="Visit BeeZee Cares Facebook page"
            >
              <FaFacebookF aria-hidden="true" />
            </a>
            <a 
              href="https://www.instagram.com/beezeecares" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link instagram"
              aria-label="Visit BeeZee Cares Instagram page"
            >
              <FaInstagram aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p className="footer-policies">Privacy Notice | Accessibility | Nondiscrimination | Terms of Use</p>
        <p className="footer-copyright">&copy; 2026 BeeZee Cares Inc. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
