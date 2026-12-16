import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { IoClose } from 'react-icons/io5'
import './YeStemPopup.css'

const YeStemPopup = () => {
  const [isVisible, setIsVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    console.log('YeStemPopup mounted or route changed', location.pathname)
    let initialTimer

    // Reset visibility when route changes
    setIsVisible(false)

    // Show popup after 1 second of visiting the site
    initialTimer = setTimeout(() => {
      console.log('Initial timer fired (1s)')
      setIsVisible(true)
      console.log('Popup shown via initial timer')
    }, 1000)

    return () => {
      console.log('YeStemPopup cleanup')
      if (initialTimer) clearTimeout(initialTimer)
    }
  }, [location.pathname])

  const handleClose = () => {
    setIsVisible(false)
    console.log('Popup closed')
  }

  const handleLinkClick = () => {
    setIsVisible(false)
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
