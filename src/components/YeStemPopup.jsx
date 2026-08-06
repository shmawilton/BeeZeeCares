import { useState, useEffect } from 'react'
import { IoClose } from 'react-icons/io5'
import './YeStemPopup.css'

const YeStemPopup = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [popupCount, setPopupCount] = useState(0)

  useEffect(() => {
    // Check if popup was dismissed in current session
    const dismissed = sessionStorage.getItem('yestem-popup-dismissed')
    const count = parseInt(sessionStorage.getItem('yestem-popup-count') || '0')
    
    if (!dismissed && count < 3) {
      // Show popups at 2s, 10s, and 20s
      const delays = [2000, 10000, 20000]
      
      delays.forEach((delay, index) => {
        if (index >= count) {
          const timer = setTimeout(() => {
            const currentCount = parseInt(sessionStorage.getItem('yestem-popup-count') || '0')
            if (currentCount < 3 && !sessionStorage.getItem('yestem-popup-dismissed')) {
              setPopupCount(currentCount + 1)
              sessionStorage.setItem('yestem-popup-count', String(currentCount + 1))
              setIsVisible(true)
            }
          }, delay)
          
          return () => clearTimeout(timer)
        }
      })
    }
  }, [])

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
      <div className="yestem-popup-container">
        <button 
          className="yestem-popup-close" 
          onClick={handleClose}
          aria-label="Close popup"
        >
          <IoClose />
        </button>
        
        <div className="yestem-popup-content">
          <div className="yestem-popup-image">
            <img 
              src="/marketing/ye-stem.jpeg" 
              alt="Young Engineers STEM Academy Program"
              loading="lazy"
            />
          </div>
          
          <div className="yestem-popup-text">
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
      </div>
    </div>
  )
}

export default YeStemPopup
