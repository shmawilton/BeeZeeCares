import { IoCallOutline, IoMailOutline } from 'react-icons/io5'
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
          <p>BeeZee Cares Inc. provides services in accordance with approved Individualized Service Plans (ISPs) and applicable Maryland Autism Waiver regulations.</p>
        </div>

        <div className="footer-section">
          <h4>Contact Information</h4>
          <ul className="contact-info">
            <li>
              <IoCallOutline className="footer-contact-icon" />
              <span>443-630-1593</span>
            </li>
            <li>
              <IoMailOutline className="footer-contact-icon" />
              <span>hello@beezeecares.com</span>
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
