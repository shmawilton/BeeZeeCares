import { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'
import './CollapsibleSection.css'

const CollapsibleSection = ({ summary, details, title }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="collapsible-section">
      <div className="collapsible-summary">
        {summary}
      </div>
      <button 
        className="collapsible-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{isOpen ? 'Show Less' : 'Learn More'}</span>
        <span className="toggle-icon">
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </span>
      </button>
      <div className={`collapsible-details ${isOpen ? 'open' : ''}`}>
        {details}
      </div>
    </div>
  )
}

export default CollapsibleSection
