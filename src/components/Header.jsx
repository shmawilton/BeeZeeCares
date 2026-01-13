import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaHome, FaInfoCircle, FaConciergeBell, FaClipboardCheck, FaEnvelope } from 'react-icons/fa'
import { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-container">
          <img 
            src="/Details/Copy of Logo.png" 
            alt="BeeZee Cares Logo" 
            className="logo"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="logo-text" style={{ display: 'none' }}>
            <span className="logo-icon">🐝</span>
            <span className="logo-name">BeeZee Cares</span>
          </div>
        </Link>

        <Link 
          to="/contact" 
          className={`mobile-contact-btn ${isActive('/contact') ? 'active' : ''}`}
        >
          <FaEnvelope />
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon-wrapper">
              <FaHome className="nav-icon" />
            </span>
            <span className="nav-text">Home</span>
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon-wrapper">
              <FaInfoCircle className="nav-icon" />
            </span>
            <span className="nav-text">About Us</span>
          </Link>
          <Link 
            to="/services" 
            className={`nav-link ${isActive('/services') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon-wrapper">
              <FaConciergeBell className="nav-icon" />
            </span>
            <span className="nav-text">Services</span>
          </Link>
          <Link 
            to="/eligibility" 
            className={`nav-link ${isActive('/eligibility') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon-wrapper">
              <FaClipboardCheck className="nav-icon" />
            </span>
            <span className="nav-text">Eligibility</span>
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon-wrapper">
              <FaEnvelope className="nav-icon" />
            </span>
            <span className="nav-text">Contact Us</span>
          </Link>
        </nav>

        <button 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="menu-icon-wrapper">
            {isMenuOpen ? <FaTimes className="menu-icon" /> : <FaBars className="menu-icon" />}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header
