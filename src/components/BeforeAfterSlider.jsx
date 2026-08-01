import { useState, useRef } from 'react'
import './BeforeAfterSlider.css'

const BeforeAfterSlider = ({ beforeImage, afterImage, beforeLabel = 'Before', afterLabel = 'After' }) => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sliderRef = useRef(null)

  const handleSliderMove = (e) => {
    if (!isDragging) return
    
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleSliderDown = (e) => {
    setIsDragging(true)
    handleSliderMove(e)
  }

  const handleSliderUp = () => {
    setIsDragging(false)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleTouchStart = (e) => {
    setIsDragging(true)
    handleTouchMove(e)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  return (
    <div 
      className="before-after-slider"
      ref={sliderRef}
      onMouseMove={handleSliderMove}
      onMouseUp={handleSliderUp}
      onMouseLeave={handleSliderUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.round(sliderPosition)}
      tabIndex={0}
    >
      <div className="before-after-container">
        <div className="before-image" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
          <img src={beforeImage} alt={beforeLabel} />
          <div className="label before-label">{beforeLabel}</div>
        </div>
        <div className="after-image">
          <img src={afterImage} alt={afterLabel} />
          <div className="label after-label">{afterLabel}</div>
        </div>
        <div 
          className="slider-handle"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleSliderDown}
          onTouchStart={handleTouchStart}
          aria-hidden="true"
        >
          <div className="slider-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BeforeAfterSlider
