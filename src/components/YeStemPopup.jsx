import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { IoClose } from 'react-icons/io5'
import './YeStemPopup.css'

const YeStemPopup = () => {
  const [isVisible, setIsVisible] = useState(false)
  const location = useLocation()

  // Pages where popup should show
  const eligiblePages = ['/', '/services']

  useEffect(() => {
    // Check if popup was dismissed in current session
    const dismissed = sessionStorage.getItem('yestem-popup-dismissed')
    
    // Only show on eligible pages
    if (!eligiblePages.includes(location.pathname) || dismissed) {
      return
    }

    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      
      // Show popup when user scrolls to 30%
      if (scrollPercent > 30 && !sessionStorage.getItem('yestem-popup-dismissed')) {
        setIsVisible(true)
        window.removeEventListener('scroll', handleScroll)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const handleClose = () => {
    setIsVisible(false)
    // Store dismissal in session storage (persists until tab closed)
    sessionStorage.setItem('yestem-popup-dismissed', 'true')
  }

  const handleLinkClick = () => {
    setIsVisible(false)
    sessionStorage.setItem('yestem-popup-dismissed', 'true')
  }

  if (!isVisible) return null

  return (
    <div className="yestem-popup-overlay" role="dialog" aria-modal="true" aria-labelledby="yestem-popup-title">
      <button 
        className="yestem-popup-close" 
        onClick={handleClose}
        aria-label="Close popup"
      >
        <IoClose />
      </button>
      
      <img 
        src="/marketing/ye-stem.jpeg" 
        alt="Young Engineers STEM Academy Program"
        className="yestem-popup-image"
        loading="lazy"
      />
      
      <div className="yestem-popup-content">
        <h3 id="yestem-popup-title">Discover STEM Excellence!</h3>
        <p>
          Explore our innovative Young Engineers STEM Academy programs. 
          Build, learn, and innovate with hands-on engineering experiences.
        </p>
        <a 
          href="https://enrollstemacademy.youngengineers.org/public/timetable?centerId=695&gradeIds&lessonType=&termId=525&weekday"
          target="_blank"
          rel="noopener noreferrer"
          className="yestem-popup-cta"
          onClick={handleLinkClick}
        >
          Explore Programs
        </a>
      </div>
    </div>
  )
}

export default YeStemPopup
