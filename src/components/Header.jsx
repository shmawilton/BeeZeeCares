import { Link, useLocation } from 'react-router-dom'
import { FaArrowLeft, FaBars, FaTimes, FaHome, FaInfoCircle, FaConciergeBell, FaHandshake, FaEnvelope, FaFlask, FaChevronDown } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isEcosystemOpen, setIsEcosystemOpen] = useState(false)
  const location = useLocation()
  const ecosystemRef = useRef(null)

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ecosystemRef.current && !ecosystemRef.current.contains(event.target)) {
        setIsEcosystemOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo-ecosystem-wrapper">
          <Link to="/" className="logo-container">
            <img
              src="/Details/Copy of Logo.png"
              alt="BeeZee Cares Logo"
              className="logo"
              loading="eager"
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

          <div className="ecosystem-switcher" ref={ecosystemRef}>
          <button
            className="ecosystem-toggle"
            onClick={() => setIsEcosystemOpen(!isEcosystemOpen)}
            aria-label="Switch between BeeZee ecosystem sites"
            aria-expanded={isEcosystemOpen}
          >
            <span className="ecosystem-label">BeeZee Cares</span>
            <FaChevronDown className={`ecosystem-chevron ${isEcosystemOpen ? 'open' : ''}`} />
          </button>
          <div className={`ecosystem-dropdown ${isEcosystemOpen ? 'open' : ''}`}>
            <div className="ecosystem-item current">
              <span className="ecosystem-name">BeeZee Cares</span>
              <span className="ecosystem-status">Current</span>
            </div>
            <a
              href="https://beezeesensory.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ecosystem-item"
              onClick={() => setIsEcosystemOpen(false)}
            >
              <span className="ecosystem-name">BeeZee Sensory Gym</span>
              <span className="ecosystem-subtitle">A BeeZee Cares initiative</span>
            </a>
          </div>
        </div>
        </div>

        <div className="mobile-action-buttons">
          <a 
            href="https://enrollstemacademy.youngengineers.org/public/timetable?centerId=695&gradeIds&lessonType=&termId=525&weekday"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-yestem-btn"
            aria-label="Visit Young Engineers STEM Academy"
          >
            <FaFlask />
          </a>
          <Link 
            to="/contact" 
            className={`mobile-contact-btn ${isActive('/contact') ? 'active' : ''}`}
            aria-label="Contact us"
          >
            <FaEnvelope />
          </Link>
        </div>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <div className="mobile-nav-header">
            <Link 
              to="/" 
              className="mobile-nav-logo"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Go to home page"
            >
              <img 
                src="/Details/Copy of Logo.png" 
                alt="BeeZee Cares Logo" 
                className="mobile-nav-logo-img"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </Link>
            <button 
              className="mobile-nav-back"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <FaArrowLeft className="mobile-nav-back-icon" aria-hidden="true" />
              <span>Back</span>
            </button>
          </div>

          <div className="nav-links-wrapper">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Navigate to home page"
            >
              <span className="nav-icon-wrapper">
                <FaHome className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">Home</span>
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Navigate to about us page"
            >
              <span className="nav-icon-wrapper">
                <FaInfoCircle className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">About Us</span>
            </Link>
            <Link 
              to="/services" 
              className={`nav-link ${isActive('/services') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Navigate to programs page"
            >
              <span className="nav-icon-wrapper">
                <FaConciergeBell className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">Programs</span>
            </Link>
            <Link 
              to="/eligibility" 
              className={`nav-link ${isActive('/eligibility') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Navigate to get involved page"
            >
              <span className="nav-icon-wrapper">
                <FaHandshake className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">Get Involved</span>
            </Link>
            <Link 
              to="/contact" 
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Navigate to contact us page"
            >
              <span className="nav-icon-wrapper">
                <FaEnvelope className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">Contact Us</span>
            </Link>
            <a 
              href="https://enrollstemacademy.youngengineers.org/public/timetable?centerId=695&gradeIds&lessonType=&termId=525&weekday"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link yestem-link"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Visit Young Engineers STEM Academy"
            >
              <span className="nav-icon-wrapper">
                <FaFlask className="nav-icon" aria-hidden="true" />
              </span>
              <span className="nav-text">Young Engineers STEM Academy</span>
            </a>
          </div>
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
